using { com.inv.master} from '../db/schema';

service catalogService @(path: 'catalogService'){

    entity students as projection on master.student;

    entity semester as projection on master.semester;

}
