import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../api/useProducts';
import RequestStatus from '../components/RequestStatus';

const emptyForm = { name: '', email: '', phone: '', topic: '', comment: '', consent: false };
const fields = [
  { key: 'name', label: 'Имя', type: 'text', autoComplete: 'name' },
  { key: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { key: 'phone', label: 'Телефон', type: 'tel', autoComplete: 'tel' }
];

function validate(form, options) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Укажите имя.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Введите корректный e-mail.';
  if (!/^\+?[\d\s()-]+$/.test(form.phone.trim()) || !/^\d{10,15}$/.test(form.phone.replace(/\D/g, ''))) {
    errors.phone = 'Введите телефон с 10–15 цифрами.';
  }
  if (!options.some(option => option.id === form.topic)) errors.topic = 'Выберите товар или тему.';
  if (!form.consent) errors.consent = 'Подтвердите согласие.';
  return errors;
}

export default function OrderPage() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    ...emptyForm, topic: params.get('topic') === 'cart' ? 'cart' : params.get('product') ?? ''
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const request = useProducts();
  const options = [
    { id: 'consultation', title: 'Консультация' },
    { id: 'cart', title: 'Заказ товаров из корзины' },
    ...(request.data ?? []).filter(product => product.isAvailable)
      .map(product => ({ id: String(product.id), title: product.title }))
  ];
  const topic = options.some(option => option.id === form.topic) ? form.topic : '';

  function update(key, value) {
    setForm(previous => ({ ...previous, [key]: value }));
    setErrors(previous => ({ ...previous, [key]: undefined }));
    setSuccess(false);
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = validate(form, options);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setForm(emptyForm);
    setSuccess(true);
  }

  function errorProps(key) {
    return { 'aria-invalid': Boolean(errors[key]), 'aria-describedby': errors[key] ? key + '-error' : undefined };
  }

  function errorText(key) {
    return errors[key] && <span className="error" id={key + '-error'}>{errors[key]}</span>;
  }

  return (
    <>
      <h1>Заявка</h1>
      <RequestStatus {...request} />
      <form className="order" onSubmit={submit} noValidate>
        {fields.map(({ key, label, ...attributes }) => (
          <label key={key}>{label}
            <input {...attributes} {...errorProps(key)} required value={form[key]}
              onChange={event => update(key, event.target.value)} />
            {errorText(key)}
          </label>
        ))}
        <label>Товар или тема
          <select {...errorProps('topic')} required value={topic}
            onChange={event => update('topic', event.target.value)}>
            <option value="">Выберите товар или тему</option>
            {options.map(option => <option key={option.id} value={option.id}>{option.title}</option>)}
          </select>
          {errorText('topic')}
        </label>
        <label>Комментарий
          <textarea rows="4" value={form.comment} onChange={event => update('comment', event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" {...errorProps('consent')} required checked={form.consent}
            onChange={event => update('consent', event.target.checked)} />
          Согласен на обработку данных
        </label>
        {errorText('consent')}
        <button type="submit">Отправить заявку</button>
        {Object.values(errors).some(Boolean) && <p role="alert">Исправьте ошибки в форме.</p>}
        {success && <p role="status">Заявка успешно подготовлена. Отправка выполняется в демонстрационном режиме.</p>}
      </form>
    </>
  );
}
