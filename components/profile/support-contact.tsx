'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import LoadingSpinerBtn from '../loading/loading-spiner-btn';
import {
  IoHelpCircle,
  IoMail,
  IoChatbubble,
  IoCheckmark,
  IoClose,
  IoCall,
  IoTime,
} from 'react-icons/io5';
import { useTranslations } from 'next-intl';

interface SupportFormData {
  name: string;
  email: string;
  subject: string;
  category: string;
  message: string;
}

type SupportCategory = {
  value: string;
  label: string;
};

type ContactMethod = {
  icon: typeof IoMail;
  title: string;
  description: string;
  contact: string;
  action: string;
  color: string;
  value: string;
};

export default function SupportContact() {
  const t = useTranslations('profile.support');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SupportFormData>();

  const supportCategories: SupportCategory[] = [
    { value: 'technical', label: t('categories.tech') },
    { value: 'account', label: t('categories.account') },
    { value: 'billing', label: t('categories.payment') },
    { value: 'feature', label: t('categories.feature') },
    { value: 'bug', label: t('categories.bugReport') },
    { value: 'other', label: t('categories.other') },
  ];

  const contactMethods: ContactMethod[] = [
    {
      icon: IoMail,
      title: t('methods.emailTitle'),
      description: t('methods.emailDesc'),
      contact: 'support@moviex.com',
      action: t('methods.emailAction'),
      color: 'text-blue-400',
      value: 'email',
    },
    {
      icon: IoChatbubble,
      title: t('methods.chatTitle'),
      description: t('methods.chatDesc'),
      contact: t('methods.chatAvail'),
      action: t('methods.chatAction'),
      color: 'text-green-400',
      value: 'chat',
    },
    {
      icon: IoCall,
      title: t('methods.phoneTitle'),
      description: t('methods.phoneDesc'),
      contact: '+84 123 456 789',
      action: t('methods.phoneAction'),
      color: 'text-purple-400',
      value: 'phone',
    },
  ];

  const onSubmit = async (data: SupportFormData) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast.success(t('toasts.sent'));
      reset();
      setShowForm(false);
    } catch (error) {
      toast.error(t('toasts.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="flex items-center space-x-3 mb-6">
        <IoHelpCircle className="text-custome-red" size={24} />
        <h2 className="text-xl font-semibold text-white">{t('heading')}</h2>
      </div>

      <div className="mb-6">
        <p className="text-gray-400">{t('intro')}</p>
      </div>

      {/* Contact Methods */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {contactMethods.map((method) => {
          const Icon = method.icon;
          return (
            <div
              key={method.value}
              className="bg-gray-800/30 border border-gray-600 rounded-lg p-6 hover:border-gray-500 transition-colors"
            >
              <div className="flex items-center space-x-3 mb-4">
                <Icon className={method.color} size={24} />
                <h3 className="text-white font-medium">{method.title}</h3>
              </div>
              <p className="text-gray-400 text-sm mb-3">{method.description}</p>
              <p className="text-gray-300 text-sm mb-4">{method.contact}</p>
              <button
                onClick={() => {
                  if (method.value === 'email') {
                    setShowForm(true);
                  } else {
                    toast.info(t('toasts.comingSoon'));
                  }
                }}
                className="w-full px-4 py-2 bg-custome-red text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
              >
                {method.action}
              </button>
            </div>
          );
        })}
      </div>

      {/* Support Form */}
      {showForm && (
        <div className="border-t border-gray-700 pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-medium">{t('form.heading')}</h3>
            <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white">
              <IoClose size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">
                  {t('form.name')}
                </label>
                <input
                  type="text"
                  id="name"
                  className={`w-full p-3 border ${
                    errors.name ? 'border-red-500' : 'border-gray-600'
                  } bg-black text-white focus:outline-none focus:ring-2 ${
                    errors.name ? 'focus:ring-red-500' : 'focus:ring-custome-red'
                  } rounded-lg`}
                  {...register('name', {
                    required: t('form.nameRequired'),
                  })}
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2">
                  {t('form.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  className={`w-full p-3 border ${
                    errors.email ? 'border-red-500' : 'border-gray-600'
                  } bg-black text-white focus:outline-none focus:ring-2 ${
                    errors.email ? 'focus:ring-red-500' : 'focus:ring-custome-red'
                  } rounded-lg`}
                  {...register('email', {
                    required: t('form.emailRequired'),
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: t('form.emailInvalid'),
                    },
                  })}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="category" className="block text-gray-300 mb-2">
                {t('form.category')}
              </label>
              <select
                id="category"
                className={`w-full p-3 border ${
                  errors.category ? 'border-red-500' : 'border-gray-600'
                } bg-black text-white focus:outline-none focus:ring-2 ${
                  errors.category ? 'focus:ring-red-500' : 'focus:ring-custome-red'
                } rounded-lg`}
                {...register('category', {
                  required: t('form.categoryRequired'),
                })}
              >
                <option value="">{t('form.categoryPlaceholder')}</option>
                {supportCategories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
              {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
            </div>

            <div>
              <label htmlFor="subject" className="block text-gray-300 mb-2">
                {t('form.subject')}
              </label>
              <input
                type="text"
                id="subject"
                className={`w-full p-3 border ${
                  errors.subject ? 'border-red-500' : 'border-gray-600'
                } bg-black text-white focus:outline-none focus:ring-2 ${
                  errors.subject ? 'focus:ring-red-500' : 'focus:ring-custome-red'
                } rounded-lg`}
                {...register('subject', {
                  required: t('form.subjectRequired'),
                })}
              />
              {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>}
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-300 mb-2">
                {t('form.content')}
              </label>
              <textarea
                id="message"
                rows={5}
                className={`w-full p-3 border ${
                  errors.message ? 'border-red-500' : 'border-gray-600'
                } bg-black text-white focus:outline-none focus:ring-2 ${
                  errors.message ? 'focus:ring-red-500' : 'focus:ring-custome-red'
                } rounded-lg resize-none`}
                {...register('message', {
                  required: t('form.contentRequired'),
                  minLength: {
                    value: 10,
                    message: t('form.contentMinLength'),
                  },
                })}
                placeholder={t('form.contentPlaceholder')}
              />
              {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
            </div>

            <div className="flex items-center space-x-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center space-x-2 px-6 py-3 bg-custome-red text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <LoadingSpinerBtn />
                ) : (
                  <>
                    <IoCheckmark size={16} />
                    <span>{t('form.submit')}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                {t('form.cancel')}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* FAQ Section */}
      <div className="border-t border-gray-700 pt-6 mt-8">
        <h3 className="text-white font-medium mb-4">{t('faq.heading')}</h3>
        <div className="space-y-4">
          <div className="bg-gray-800/30 border border-gray-600 rounded-lg p-4">
            <h4 className="text-white font-medium mb-2">{t('faq.q1')}</h4>
            <p className="text-gray-400 text-sm">{t('faq.a1')}</p>
          </div>

          <div className="bg-gray-800/30 border border-gray-600 rounded-lg p-4">
            <h4 className="text-white font-medium mb-2">{t('faq.q2')}</h4>
            <p className="text-gray-400 text-sm">{t('faq.a2')}</p>
          </div>

          <div className="bg-gray-800/30 border border-gray-600 rounded-lg p-4">
            <h4 className="text-white font-medium mb-2">{t('faq.q3')}</h4>
            <p className="text-gray-400 text-sm">{t('faq.a3')}</p>
          </div>
        </div>
      </div>

      {/* Support Hours */}
      <div className="mt-8 p-4 bg-gray-800/30 border border-gray-600 rounded-lg">
        <div className="flex items-center space-x-3 mb-2">
          <IoTime className="text-custome-red" size={20} />
          <h4 className="text-white font-medium">{t('hours.heading')}</h4>
        </div>
        <p className="text-gray-400 text-sm whitespace-pre-line">{t('hours.schedule')}</p>
      </div>
    </div>
  );
}
