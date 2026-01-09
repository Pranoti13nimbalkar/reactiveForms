import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'reactiveForms';
  signUpForm! : FormGroup
  
  ngOnInit(): void {
    this.signUpForm=new FormGroup({
      UserName :new FormControl(null,[Validators.required] ,[]),
      email: new FormControl(null,[Validators.required] ,[])
    })
  }
  onSubmit(){
    console.log(this.signUpForm)
    this.signUpForm.reset()
  }
}
