using {db.books as mybook  } from '../db/booksdatamodel';

service Bookssrv {
    entity BookSet as projection on mybook.Books;
}
annotate Bookssrv.BookSet with @(
    UI:{
        SelectionFields  : [
            title,price
        ],
        LineItem  : [
            {$Type:'UI.DataField',Value:title},
             {$Type:'UI.DataField',Value:price}
        ],
    }
)