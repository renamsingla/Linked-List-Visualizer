const { v4: uuid } = require('uuid');

// initializing the linked list
class node{
    constructor(data, next){
        this.data= data;
        this.next=null;
        this.id=uuid();
    }
}

let head= new node();
let tail= new node();
let size=0;



class List extends node{

    static AddFirst(data, LinkedList){
            let nn= new node();
            nn.data=data;
            
            if(size==0){
                tail=nn;
                head=nn;
                size=size+1;
            }else{
                nn.next=head; 
                head=nn;
                size=size+1;
            }
            let newList=[...LinkedList];
            newList.unshift(nn);
            LinkedList= [...newList];
            // console.log("size:",size, "added at first" , data);
            return LinkedList;
    }

    static AddLast(data, LinkedList){
        let nn= new node();
        nn.data=data;
        if(size==0){
            tail=nn;
            head=nn;
            size=size+1;
            
        }else{
            tail.next=nn;
            tail=nn;
            size=size+1;
        }
        let newList=[...LinkedList];
        newList.push(nn); 
        LinkedList= [...newList];
        // console.log("size:",size, "added at last" , data);
        // console.log(LinkedList)
        return LinkedList; 
    }

    static AddIndex(data, k, LinkedList){
        if(k==0){
            return this.AddFirst(data, LinkedList);
        }if (k==size) {
            return this.AddLast(data, LinkedList)
        } else {
            let nn= new node();
            nn.data=data;
            
            let prev= new node();
            prev= List.GetNode(k-1);
            nn.next=prev.next;
            prev.next=nn;
            size++;

            let newList=[...LinkedList];
            newList.splice(k,0,nn);
            LinkedList= [...newList];
        }
        // console.log("size:",size, "added at index",k, "data" , data);
        return LinkedList;
    } 
    static GetNode(k){
        if(k<0 || k>=size){
            return null;
        }
        let temp=new node();
        temp= head;
        for(let i=0;i<k;i++){
            temp= temp.next;
        }
        return temp;
    }

    static GetIndex(k){
        let indexNode= new node();
        indexNode= List.GetNode(k);
        return indexNode;

    }

    static DeleteFirst(LinkedList){
        if(size==0){
            return LinkedList;
        }
        if(size==1){
            head=null;
            tail=null;
            let newList=[];
            LinkedList=[...newList];
        }else{
            let temp= new node();
            temp=head.next;
            head.next=null;
            head=temp;
            let newList=[...LinkedList]
            var pop= newList.shift();
            LinkedList=[...newList];
        }
        size=size-1;
        return LinkedList;
    }

    static DeleteLast(LinkedList){
        if(size==0){
            return LinkedList;
        }
        if(size==1){
            return LinkedList=this.DeleteFirst(LinkedList)
        }else{
            let temp= new node();
            temp= List.GetNode(size-2);
            temp.next=null;
            tail=temp;
            let newList=[...LinkedList];
            var pop=newList.pop();
            LinkedList=[...newList];
        }
        size=size-1;
        return LinkedList;
    }

    static DeleteIndex(k, LinkedList){
        if(k<0 || k>=size){
            return LinkedList;
        }
        if(k==0){
            return this.DeleteFirst(LinkedList)
        }if(k==size-1){
            return this.DeleteLast(LinkedList)
        }else{
            let temp1= new node();
            temp1= this.GetNode(k-1);
            let temp2= new node();
            temp2=temp1.next;
            temp1.next=temp2.next;
            temp2.next=null
            size=size-1;
            let newList=[...LinkedList]
            newList.splice(k,1);
            LinkedList=[...newList]
            return LinkedList;
        }
    }

    static Clear(){
        head=null;
        tail=null;
        size=0;
        return;
    }
}

module.exports=List;