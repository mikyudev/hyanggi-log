import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';
import { useAppStore } from '../../store';

interface LoginScreenProps {
  onBack: () => void;
  onComplete: () => void;
  onGoSignup: () => void;
}

export function LoginScreen({ onBack, onComplete, onGoSignup }: LoginScreenProps) {
  const login = useAppStore((state) => state.login);
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isIdValid = id.trim().length > 0;
  const isPasswordValid = password.length >= 8;
  const canSubmit = isIdValid && isPasswordValid && !loading;

  const handleSubmit = async () => {
    if (!canSubmit) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      await login({
        id: id.trim(),
        password,
      });
      onComplete();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : '로그인에 실패했어요. 다시 시도해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full flex flex-col" style={{ background: '#FAFAF8' }}>
      <div className="pt-6 px-6 pb-4 flex items-center gap-3 shrink-0">
        <motion.button
          className="w-9 h-9 rounded-full bg-[#F5F3EF] flex items-center justify-center"
          onClick={onBack}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft size={18} className="text-[#8A8680]" />
        </motion.button>
        <div>
          <p className="text-[#B8B4AE]" style={{ fontSize: '0.6875rem', letterSpacing: '0.1em' }}>LOG IN</p>
          <h2 className="text-[#1A1A1A]" style={{ fontSize: '1.375rem', fontFamily: "'Playfair Display', serif" }}>
            로그인
          </h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-6">
        <div className="mb-5">
          <label className="block text-[#B8B4AE] mb-2" style={{ fontSize: '0.6875rem', letterSpacing: '0.08em' }}>
            아이디
          </label>
          <input
            type="text"
            value={id}
            onChange={(event) => {
              setId(event.target.value);
              if (error) {
                setError('');
              }
            }}
            placeholder="아이디를 입력해 주세요"
            className="w-full px-4 py-3.5 rounded-2xl bg-white border text-[#1A1A1A] placeholder:text-[#D4D0C8] outline-none transition-colors"
            style={{
              fontSize: '0.9375rem',
              borderColor: id.length > 0 ? (isIdValid ? '#6B7B5E' : '#E8E6E1') : '#E8E6E1',
            }}
            autoComplete="username"
          />
        </div>

        <div className="mb-3">
          <label className="block text-[#B8B4AE] mb-2" style={{ fontSize: '0.6875rem', letterSpacing: '0.08em' }}>
            비밀번호
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                if (error) {
                  setError('');
                }
              }}
              placeholder="8자 이상 입력해 주세요"
              className="w-full px-4 py-3.5 pr-12 rounded-2xl bg-white border text-[#1A1A1A] placeholder:text-[#D4D0C8] outline-none transition-colors"
              style={{
                fontSize: '0.9375rem',
                borderColor: password.length > 0 ? (isPasswordValid ? '#6B7B5E' : '#E8E6E1') : '#E8E6E1',
              }}
              autoComplete="current-password"
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  void handleSubmit();
                }
              }}
            />
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#B8B4AE]"
              onClick={() => setShowPassword((value) => !value)}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {error && (
          <p className="text-[#C45050] mb-5" style={{ fontSize: '0.8125rem', lineHeight: 1.5 }}>
            {error}
          </p>
        )}

        <motion.button
          className="w-full py-4 rounded-2xl tracking-wide"
          style={{
            fontSize: '0.9375rem',
            backgroundColor: canSubmit ? '#1A1A1A' : '#E8E6E1',
            color: canSubmit ? '#FAFAF8' : '#B8B4AE',
          }}
          onClick={() => void handleSubmit()}
          disabled={!canSubmit}
          whileTap={canSubmit ? { scale: 0.97 } : {}}
        >
          {loading ? '로그인 중...' : '로그인'}
        </motion.button>

        <div className="flex items-center justify-center gap-1.5 mt-6">
          <span className="text-[#B8B4AE]" style={{ fontSize: '0.875rem' }}>아직 계정이 없으신가요?</span>
          <motion.button
            className="text-[#6B7B5E] underline underline-offset-2"
            style={{ fontSize: '0.875rem' }}
            onClick={onGoSignup}
            whileTap={{ scale: 0.96 }}
          >
            회원가입
          </motion.button>
        </div>
      </div>
    </div>
  );
}
