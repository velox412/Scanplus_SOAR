package ATM;

import java.util.Arrays;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.Set;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.stream.Collectors;
import java.util.stream.IntStream;
import java.util.stream.Stream;

public class Test {
	
	public static void main(String[] args) {
		
		//String input = "Java alrtical is Awsome";
		
//	Character result =	input.chars().mapToObj(s->Character.toLowerCase(Character.valueOf((char) s)))
//		              .collect(Collectors.groupingBy(Function.identity(), LinkedHashMap::new, Collectors.counting()))
//		              .entrySet()
//		              .stream()
//		              .filter(entry-> entry.getValue()==1L)
//		              .map(entry->entry.getKey())
//		              .findFirst()
//		              .get();
//	
//	System.out.println("Result:: "+result);
		
//	Character result = input.chars()
//		     .mapToObj(c -> (char) c)
//		     .filter(ch-> input.indexOf(ch) == input.lastIndexOf(ch))
//		     .findFirst()
//		     .orElse(null);
//	
//	System.out.println("Result:: "+result);
		
//	Character result =input.chars()
//		.mapToObj(s-> Character.toLowerCase(Character.valueOf((char) s)))
//		.collect(Collectors.groupingBy(Function.identity(), LinkedHashMap::new, Collectors.counting()))
//		.entrySet()
//		.stream()
//		.filter(entry->entry.getValue()>1L)
//		.map(entry->entry.getKey())
//		.findFirst()
//		.get();
//	
//	
//	System.out.println("result:: "+result);
		
		
		
//		int []input = {1, 2, 4, 1};
//		
//		boolean result = duplicate(input);
//		
//		System.out.println(result);
		
//		System.out.println("Current Local Date: "+ java.time.LocalDate.now());
//		
//		System.out.println("Current Local Time: "+ java.time.LocalTime.now());
//		
//		System.out.println("Current Local DateAndTime: "+ java.time.LocalDateTime.now());
		
		
//		List<String> list1 = Arrays.asList("Java", "8");
//		List<String> list2 = Arrays.asList("Explained", "Through","Program");
//		
//		Stream<String> result = Stream.concat(list1.stream(), list2.stream());
//		
//		result.forEach(str-> System.out.println(str+""));
		
//		byte x = 127;
//	    System.out.println(x++);
//		System.out.println(x++);
//		
//		System.out.print(x);
		
//		Integer x = 127;
//		Integer y = 127;
//		
//		Integer a = 128;
//		Integer b = 128;
//		
//		System.out.println(a==b);
//		
//		System.out.println(x==y);
		
		//int [] arr = {4,2, 5,3,7};
		
//		Integer secondMax = Arrays.stream(arr)
//				.boxed()
//				.sorted((e1,e2) ->e2-e1)
//				.skip(1)
//				.min((e1,e2)-> e2-e1)
//				.get();
//				
//		System.out.println("Find SecondMax element: "+secondMax);
		
//		int maxNumber = Arrays.stream(arr).max().getAsInt();
//		int minNumber = Arrays.stream(arr).min().getAsInt();
//		
//		System.out.println("Find Max Number: "+maxNumber);
//		System.out.println("Find Min Number: "+minNumber);
		
//		Arrays.stream(arr).filter(a->a%2!=0).forEach(System.out::println);
		
	
	
//	public static boolean duplicate(int[] numbers) {
		
//		List<Integer> list = Arrays.stream(numbers).boxed()
//		          .collect(Collectors.toList());
//		
//		Set<Integer> set = new HashSet<>(list);
//		
//		if(set.size() == list.size()) {
//			
//			return false;
//		}
//		
//		return true;
		
//		Set<Integer> set = new HashSet<>();
//		
//	     return	Arrays.stream(numbers)
//		      .anyMatch(nums -> !set.add(nums));
		     
		
	//}
	
//	Scanner sc = new Scanner(System.in);
//	
//	System.out.println("Enter a String: ");
//	
//	String input = sc.nextLine();
	
	//input = input.toLowerCase();
	
//	int vowelCount = 0;
//	int consonantCount = 0;
//	
//	for(int i = 0; i<input.length(); i++) {
//		char c = input.charAt(i);
//		
//		if(c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
//			vowelCount++;
//		}else if(c >= 'a' && c <= 'z') {
//			consonantCount++;
//		}
//	}
//	
//	System.out.println("Vowels Counts: "+ vowelCount +", Consonant Counts: "+ consonantCount);
	
//	 List<Character> vowel = Arrays.asList('a','e','i','o','u');
//	  
//	 long vowelsCount = input.chars().mapToObj(c -> (char) c).filter(vowel::contains).count();
//	
//	 System.out.println("Vowels Counts: "+ vowelsCount);
//	 
//	 Predicate<Character> isAlphabet = c -> c >= 'a' && c <= 'z';
//	 
//	 long consonantCount = input.chars().mapToObj(c -> (char) c).filter(isAlphabet.and(c ->!vowel.contains(c))).count();
//	
//	 System.out.println("Consonant Count: "+ consonantCount);
	
	
//	String reverse = input.chars().mapToObj(c -> (char) c).reduce("", (s,c) -> c+s, (s1,s2) -> s2+s1);
//	
//	
//	System.out.println("Reverse String : "+reverse);
	
//	Map<Character, Long> countChar = input.chars().mapToObj(c -> (char) c).collect(Collectors.groupingBy(a->a, LinkedHashMap::new , Collectors.counting()));
//	
//	System.out.println("Count Characters: "+ countChar);
	
//	List<Integer> reduceTosum = Arrays.asList(1,2,3,2,1);
//	
//	int sum = reduceTosum.stream().reduce(0, Integer::sum);
//	
//	System.out.println("Sum numbers: "+sum);
//	
//	List<String> words = Arrays.asList("Java", "Python", "JavaScript");
//	
//	words.forEach(word ->System.out.println(word.length()));
//	
//	reduceTosum.stream().distinct().forEach(System.out::println);
		
//    List<String> names = Arrays.asList("Charlie", "Alice", "Bob");
//    
//    names.stream().sorted().forEach(System.out::println);
		
//   List<String> letter = Arrays.asList("a", "bb", "ccc", "dd", "ccc");
//     
//   Map<Integer, List<String>> groupd =  letter.stream().collect(Collectors.groupingBy(String::length));
//   
//   System.out.println("groupping : "+groupd);
		
//		int num = 12345;
//		
//		int reverse = 0;
//		
//		while(num!=0) {
//			reverse = reverse*10 + num%10;
//			num/=10;
//		}
//	
//		System.out.println("Reverse Number without using string : "+reverse);
		
		//int[] array_nums = {1, 7, 8, 5, 7, 13, 0, 2, 4, 9};
		
//		//output:: 5,7,9,13 , 1, 0, 2, 4, 8,
//		
//		int i = 0;
//		
//		System.out.println("Original Numbers: "+ Arrays.toString(array_nums));
//		
//		while(i < array_nums.length && array_nums[i]%2==0)
//			i++;
//		
//		for(int j = i+1; j<array_nums.length; j++) {
//			if(array_nums[j]%2!=0) {
//				int temp = array_nums[i];
//				array_nums[i] = array_nums[j];
//				array_nums[j] = temp;
//				i++;
//			}
//		}
//		
//		System.out.println("New Array :: "+Arrays.toString(array_nums));'
		
		
//		List<Integer> oddNumber = Arrays.stream(array_nums)
//		       .filter(num -> num%2==0)
//		       .boxed()
//	           .collect(Collectors.toList());
//		
//		List<Integer> evenNumber = Arrays.stream(array_nums)
//		       .filter(num -> num%2!=0)
//		       .boxed()
//		       .collect(Collectors.toList());
//		
//		evenNumber.addAll(oddNumber);
//		
//		int[] newArray = evenNumber.stream().mapToInt(Integer::intValue).toArray();
//		
//		System.out.println("New Arrays: "+ Arrays.toString(newArray));
//		
		
//		int[] newArray = Arrays.stream(array_nums)
//		        .boxed()
//		        .sorted((a,b)-> Integer.compare(b%2, a%2))
//		        .mapToInt(Integer::intValue).toArray();
//		System.out.println("New Arrays:: "+Arrays.toString(newArray));
		
//		String str = "abcc";
//		
//		Character str1 = str.chars().mapToObj(c -> (char) c)
//		           .filter(a-> str.indexOf(a) == str.lastIndexOf(a)).findFirst().orElse(null);
//		
//		System.out.println(str1);
		
		
		//int []array_num = {1, 7, 8, 5, 7, 13, 0, 2, 4, 9};
		
//		int i = 0;
//		
//		while(i > array_num.length && array_num[i]%2==0)
//			i++;
//		
//		for(int j = i +1; j<array_num.length; j++) {
//			if(array_num[j]%2!=0) {
//				int temp = array_num[i];
//				array_num[i] = array_num[j];
//				array_num[j] = temp;
//				i++;
//			}
//		}
//		
//		System.out.println("Odd Number shift Right Side:: "+Arrays.toString(array_num));
		
//	int[] output = Arrays.stream(array_num).boxed()
//		.sorted((a,b)-> Integer.compare(b%2, a%2))
//		.mapToInt(Integer::intValue).toArray();
//	
//	System.out.println("New Array:: "+Arrays.toString(output));
		
		
//		Integer[] genericArray = {1, 2, 3, 2, 4, 5, 1, 6, 3};
//	
//		System.out.println(checkDuplicates(genericArray));
		
		
//		String str  = "JavaTest#@!";
//		
//		int count = 0;
//		
//		String removeSpecialChar = "";
//		
//		for(int i = 0; i<str.length(); i++) {
//			
//			if(!Character.isDigit(str.charAt(i)) && !Character.isLetter(str.charAt(i)) && !Character.isWhitespace(str.charAt(i))) {
//				count++;
//			}else {
//				removeSpecialChar = removeSpecialChar + str.charAt(i);
//			}
//		}
//		
//		if(count == 0) {
//			System.out.println("There are no special character in string");
//		}else {
//			System.out.println("There are special character found : "+count);
//			
//		}
//		
//		System.out.println("There are Remove Special character: "+removeSpecialChar);
		
		
//		int[] arr = {1,2,3,5,6,8,11};
//		
//		int max = Arrays.stream(arr).max().orElse(0);
//		
//		Set<Integer> setNumber = new HashSet<>();
//		
//		for(int num : arr) {
//			setNumber.add(num);
//		}
//		
//		System.out.println("Missing Number : ");
//		
//		for(int i = 1; i <= max; i++) {
//			if(!setNumber.contains(i)) {
//				System.out.print(i + " ");
//			}
//		}
		
//		int sum = (6*7)/2;
//		
//		int actualSum = 0;
//		
//		for(int i = 0; i<arr.length; i++) {
//			actualSum = actualSum + arr[i];
//		}
//		
//		System.out.println("Missing Number is : "+(sum -actualSum));
		
//		String str = "This is JavaTest This is JavaTest";
//		
//	    int mid = str.length()/2;
//	    
//	    String lowerCase = "";
//	    String upperCase = "";
//	    
//	    for(int i = 0; i < str.length(); i++) {
//	    	if(i < mid) {
//	    		lowerCase = lowerCase + Character.toLowerCase(str.charAt(i));
//	    	}else {
//	    		upperCase = upperCase + Character.toUpperCase(str.charAt(i));
//	    	}
//	    }
//	    
//	    System.out.println(lowerCase + upperCase);
		
		
//		String str = "cloudTech";
//		
//		removeChar(str, 'c');
		
		//int i = 1234;
		
//		String str = Integer.toString(i);
//		
//	    System.out.println(str.length());
		
//		int count = 0;
//		
//		while(i > 0) {
//			
//			count++;
//			i = i/10;
//		}
//		
//		System.out.println(count);
//		
//		
//		
//	}
	
//	public static boolean isRotation(String str1, String str2) {
//		
//		return (str1.length() == str2.length()) && ((str1 + str2).indexOf(str2) != -1);
//		
//	}
	
//	public static <T> Set<T> checkDuplicates(T[] array){
//		
//		Set<T> seenRecord = new HashSet<>();
//		
//		return Arrays.stream(array).filter(val -> !seenRecord.add(val)).collect(Collectors.toSet());
//	}
	
	
//	public static void removeChar(String str , char c) {
		
		
//		
//		int n = str.length();
//		
//		String  finalStr = "";
//		
//		for(int i = 0; i < n; i++) {
//			if(str.charAt(i) !=c) {
//				finalStr = finalStr + str.charAt(i);
//			}
//		}
//		
//		System.out.println("Final String is : "+ finalStr);
//		
//	}
		
		
//		int[] arr = {1,2,3,5,6,8,9,11};
//		
//		int max = Arrays.stream(arr).max().orElse(0);
//		
//		Set<Integer> setNumber = new HashSet<>();
//		
//		for(int num : arr) {
//			setNumber.add(num);
//		}
//		
//		System.out.println("Missing Number is: ");
//		
//		for(int i = 1; i<= max; i++) {
//			if(!setNumber.contains(i)) {
//				System.out.println(i + " ");
//			}
//		}
		
//		String str = "This is java This is java";
//		
//		int mid = str.length()/2;
//		
//		String lowerCase = "";
//		String upperCase = "";
//		
//		for(int i = 0; i<str.length(); i++) {
//			if(i < mid) {
//				lowerCase = lowerCase + Character.toLowerCase(str.charAt(i));
//			}else {
//				upperCase = upperCase + Character.toUpperCase(str.charAt(i));
//			}
//		}
//		
//		System.out.println(lowerCase + upperCase);
		
		
//		String str = "cloudTech";
//		
//		isRemove(str, 'c');
		
		
//		int[] arr = {4, 3, 2, 7, 3,4, 8};
//		
//		int thirdnumber = Arrays.stream(arr).boxed().sorted(Comparator.reverseOrder()).skip(0).findFirst().get();
//	    System.out.println(thirdnumber);
		
//		int[] arr = {4,3,2,7,3, 4, 8};
//		
//		int max  = Arrays.stream(arr).max().orElse(0);
//		
//		Set<Integer> setNumber = new HashSet<>();
//		
//		for(int num : arr) {
//			setNumber.add(num);
//		}
//		
//		System.out.println("Missing Numbers: ");
//		
//		for(int i = 1; i<= max; i++) {
//			if(!setNumber.contains(i)) {
//				System.out.println(i);
//			}
//		}
		
	}
	
//	public static void isRemove(String str , char c) {
//		int len = str.length();
//		
//		String finalStr = "";
//		
//		for(int i = 0; i<len; i++) {
//			
//			if(str.charAt(i) != c) {
//				finalStr = finalStr + str.charAt(i);
//			}
//			
//		}
//		
//		System.out.println("Remove Character c : "+finalStr);
//	}

	
}
