export class Project {
    title='';
    week = 0;
    programmingLanguage = '';
    path = '';
    description = '';
    lesson = '';

    constructor(title, week, programmingLanguage, path, description, lesson){
        this.title = title;
        this.week = week;
        this.programmingLanguage = programmingLanguage;
        this.path = `projects/${path}/index.html`;
        this.description = description; 
        this.lesson = lesson; 
    }

    run(){
        window.open(this.path, "_blank")
    }

    edit(key, value){
       this.key = value; 
    }
}
 