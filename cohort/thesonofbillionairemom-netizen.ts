interface cohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}
const myProfile: cohortMember ={
name: "Abdiwali Abdi",
location: "garissa, kenya",
goals: [ "Become a skilled full-stack software engineer",
    "Build practical software projects",
    "Improve my problem-solving skills"],
    githubUrl: "https://github.com/thesonofbillionairemom-netizen"
};
function introduce(member: cohortMember): string {
    return `Hello, my name is ${member.name}. I am from ${member.location}. my goals are to ${member.goals.join(",")}.`;
}


console.log(introduce(myProfile));