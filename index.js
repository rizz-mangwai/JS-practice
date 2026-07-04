const video = ["Mr beast", "60 Seconds", "cheque mates"]
const comments = ["comments are here"];


function selectVideo (addComment){
    const videoValue = prompt ("select video : \n\n '1' for 'Mr beast', '2' for '60 Seconds', '2' for 'cheque mates' ")
    
    let videoName;
    if(videoValue === '1'){
        videoName = video[0]
    }else if(videoValue === '2'){
        videoName = video[1]
    }else if(videoValue === '3'){
        videoName = video[2]
    }
    else{
        console.log("error: invalid video")
    }
    return ;



const comment = prompt("put comment here")
const commentIndex = addComment(videoName, comment)

console.log(`comment added`)
return function(){
     const updatedComment = prompt(`Enter your updated comment ${updatedComment} `);
        };
        comment.text = updatedComment;
        console.log(`Your comment has been successfully updated to:\n\n${updatedComment}`);
    }


console.log("welcome to flattube")
const editComment = selectVideo((video, comments) => {
    const commentData = {
      video : videoName,
      text : comments
    };

     if(video.comments.length === 0){
        commentData.id = 1;
    }
    else{
        commentData.id = video.comments[video.comments.length - 1].id + 1;
    }


    video.comments.push(commentData);
    return commentData.id;
});