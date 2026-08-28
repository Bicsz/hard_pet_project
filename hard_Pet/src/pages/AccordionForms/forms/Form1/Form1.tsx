import { useForm } from "react-hook-form";

import { Input } from "../../components/Input";
import { Select } from "../../components/Select";
import { Checkbox } from "../../components/Checkbox";

const Form1 = () => {
  const form = useForm(); //Такой формат объявления нравится больше, особенно когда будет хуков 20-30 вызываться, чтобы понимать что от куда

  const onSubmit = (data: unknown) => {
    console.log(data);
  };

  return (
    <form className="form" onSubmit={form.handleSubmit(onSubmit)}>
      <Input placeholder="Введите имя" {...form.register("name")} />

      <Select defaultValue="" {...form.register("role")}>
        <option value="">Выберите роль</option>
        <option value="frontend">Frontend</option>
        <option value="backend">Backend</option>
        <option value="qa">QA</option>
      </Select>

      <Checkbox
        label="Получать уведомления"
        {...form.register("notifications")}
      />

      <Input placeholder="Фамилия" {...form.register("surname")} />

      <Input type="email" placeholder="Email" {...form.register("email")} />

      <Input type="tel" placeholder="Телефон" {...form.register("phone")} />

      <Input type="number" placeholder="Возраст" {...form.register("age")} />

      <Input placeholder="Город" {...form.register("city")} />

      <Input placeholder="Страна" {...form.register("country")} />

      <Input
        type="number"
        placeholder="Опыт работы"
        {...form.register("experience")}
      />

      <Select defaultValue="" {...form.register("level")}>
        <option value="">Уровень</option>
        <option value="junior">Junior</option>
        <option value="middle">Middle</option>
        <option value="senior">Senior</option>
      </Select>

      <Select defaultValue="" {...form.register("employment")}>
        <option value="">Тип занятости</option>
        <option value="fulltime">Full-time</option>
        <option value="parttime">Part-time</option>
      </Select>

      <Select defaultValue="" {...form.register("education")}>
        <option value="">Образование</option>
        <option value="school">Среднее</option>
        <option value="college">Среднее специальное</option>
        <option value="university">Высшее</option>
      </Select>

      <Input
        placeholder="Ссылка на портфолио"
        {...form.register("portfolio")}
      />

      <Input placeholder="GitHub" {...form.register("github")} />

      <Input
        type="number"
        placeholder="Желаемая зарплата"
        {...form.register("salary")}
      />

      <Select defaultValue="" {...form.register("workFormat")}>
        <option value="">Формат работы</option>
        <option value="office">Офис</option>
        <option value="remote">Удалённо</option>
        <option value="hybrid">Гибрид</option>
      </Select>

      <Select defaultValue="" {...form.register("englishLevel")}>
        <option value="">Уровень английского</option>
        <option value="a2">A2</option>
        <option value="b1">B1</option>
        <option value="b2">B2</option>
        <option value="c1">C1</option>
      </Select>

      <Checkbox label="Готов к переезду" {...form.register("relocation")} />

      <Checkbox label="Получать новости" {...form.register("newsletter")} />
      <button type="submit">Submit</button>
    </form>
  );
};

export default Form1;
