import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  CopyUrl() {
 

    navigator.clipboard.writeText(window.location.origin)
    .then(()=>{
      alert("Url Copied")
    })
    .catch((err)=>{
      console.log("Error ocured : ",err);
      
    })
     
    
  }
}
