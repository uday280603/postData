import { Component } from "@angular/core";
import { postData } from "src/const/postData";



@Component({
    selector:`app-post`,
    templateUrl:`./post.component.html`,
    styleUrls : [`./post.component.sass`]
})
export class PostComponent{
    postArr = postData
}