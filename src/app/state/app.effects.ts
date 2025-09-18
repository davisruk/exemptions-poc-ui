import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as AppActions from './app.actions';
import { ApiService } from '../service/api.service';
import { catchError, map, of, switchMap, withLatestFrom, filter } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectSelectedStoreId } from './app.selectors';

@Injectable()
export class AppEffects {
  private actions$ = inject(Actions);
  private api = inject(ApiService);
  private store = inject(Store);

  loadStores$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadStores),
      switchMap(() =>
        this.api.getStores().pipe(
          map(stores => AppActions.loadStoresSuccess({ stores })),
          catchError(err => of(AppActions.loadStoresFailure({ error: String(err?.message || err) })))
        )
      )
    )
  );

  // When stores load, if one is selected (auto or user), load its exemptions
  afterStores$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadStoresSuccess),
      withLatestFrom(this.store.select(selectSelectedStoreId)),
      filter(([_, id]) => id != null),
      map(([_, id]) => AppActions.loadExemptions({ storeId: id as number}))
    )
  );

  onSelectStore$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.selectStore),
      map(({ storeId }) => AppActions.loadExemptions({ storeId }))
    )
  );

  loadExemptions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadExemptions),
      switchMap(({ storeId }) =>
        this.api.getExemptions(storeId).pipe(
          map(data => AppActions.loadExemptionsSuccess({ data })),
          catchError(err => of(AppActions.loadExemptionsFailure({ error: String(err?.message || err) })))
        )
      )
    )
  );

  querySPAEligibility$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.querySPAEligibility),
      switchMap(({ query }) =>
        this.api.getSPADetails(query).pipe(
          map(data => AppActions.querySPAEligibilitySuccess({data})),
          catchError(err => of(AppActions.querySPAEligibilityFailure({error: String(err?.message || err)})))
        )
      )
    )
  );
}
