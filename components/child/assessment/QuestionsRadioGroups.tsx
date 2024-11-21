import { Text, View } from "react-native";
import { FormValues } from "@/app/child/assessment";
import { useFormikContext } from "formik";
import Divider from "@/components/common/Divider";
import RadioButton from "@/components/form/RadioButton";

interface Props {
  questions: {
    title: string;
    answers: string[];
  }[];
}

export default function QuestionsRadioGroups({ questions }: Props) {
  const { values } = useFormikContext<FormValues>();

  return questions.map((question, index) => (
    <View className="gap-4" key={`${question.title}-${index}`}>
      <Text className="text-lg font-roboto-700 font-bold">
        {question.title}
      </Text>
      <View className="rounded-xl bg-white px-4">
        {question.answers.map((answer, answerIndex) => (
          <View key={`${question.title}-${answer}`}>
            <RadioButton
              name={`questions.${question.title}`}
              label={answer}
              value={answer}
              selected={values.questions[question.title] === answer}
            />
            {answerIndex !== question.answers.length - 1 && (
              <Divider className="mx-4" />
            )}
          </View>
        ))}
      </View>
    </View>
  ));
}
