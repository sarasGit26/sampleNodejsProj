namespace com.inv;
using { com.reuse } from './reuse';
//to make the artifect unique -generally we use it as com.inv or com.companyname
//  type guid : String(32);

//aspect : anything which has been defined as a reuseable entity block for example - @sap/cds/common and reuse.address 
using {cuid , temporal, managed } from '@sap/cds/common';
context master {
    entity student: reuse.address {
        key ID : reuse.guid;
        name : String(64);
        subject : String(32);
        //Creating a foreign key -column name will be class_id
        class : Association to semester;
        city : String(32);
        backlog : Boolean;
        age : Int16; 
    }

    entity semester {
        key ID : reuse.guid;
        sem: String(42);
        hod : String(64);
        specilization : String(64);

    }

    entity book {
        key ID : reuse.guid;
        author : String(80);
        name : String(80);
    }
}
context trans {
    entity subs: cuid, temporal, managed {
        student: Association to one master.student;
        book: Association to one master.book;

    }
}


