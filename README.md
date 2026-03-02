1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

Ans: getElementById() is used to select a single element by its unique id, getElementsByClassName( ) is used to find multiple elements containing the same class name in the form of HTMLcollection, querySelector() / querySelectorAll() retrieves elements according to given CSS selector.

2. How do you create and insert a new element into the DOM?

Ans: To create a new element into the DOM, i first create a new element by document.createElement(), then i use innerText or innerHTML to insert data in the element, then to finally push it in the DOM, i use appendChild() on parent element. For example:

var newDiv = document.createElement("div");

newDiv.innerText = "Hello World";

var parent = document.getElementById("container");

parent.appendChild(newDiv);

3. What is Event Bubbling? And how does it work?

Ans: Event Bubbling is when there is an event in target element and then it propagates to parent element after being run on the child element. It works like an event taking place on a child element goes to the parent element and then to the grandparent element as it bubbles up until to the very top element unless it is stopped by stopPropagation(). Suppose there is a button in div, and both button and div have click event listener,

1. At first the event in the button takes place
2. then the event in div takes place
3. the the event propagates up to the body if there is a listener there
This is how event bubbling works

4.  What is Event Delegation in JavaScript? Why is it useful?

Ans: Event Delegation is the technique of putting one event in parent element rather than putting multiple element in many child element. It works because of event bubbling, as an event takes place in child element, it bubbles up to the parent element and the parent element can detect which child element the event took place in by event.target. It is useful because:

1. It decreases the number of event and makes the code cleaner

2. It works well with dynamically created elements

3. It is much more efficient way if there are multiple same type of elements

For example, instead of adding click event in multiple child buttons, i can just add a click event in parent button and when the event occurs, the parent can determine in which child it happened by event.target.
In my code, i used event delegation for job cards, as they created dynamically i had one event listener in the parent element and then configured the the button clicks inside it.

5. What is the difference between preventDefault() and stopPropagation() methods?

Ans: preventDefault() is what used to prevent the occurrence of default behavior that happens in a browser like a link taking to another webpage or stopping a form from being submitted, whereas stopPropagation is what stops the event from bubbling up to the parent element from the child element, for example if there is a button in div and both have the same event, then putting stopPropagation() in button will stop the event from running in div by default after running in the child button.