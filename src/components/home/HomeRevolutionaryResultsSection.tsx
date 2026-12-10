import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Clock, Users, DollarSign, Target, Zap, Award, Building2, ArrowUp, Sparkles, CheckCircle, Brain, ArrowRight, ArrowDown } from 'lucide-react';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/enhanced-animations';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import maleDentistImage from '@/assets/male-dentist-white.png';
interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}
const AnimatedCounter = ({
  value,
  suffix = '',
  prefix = '',
  decimals = 0
}: AnimatedCounterProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const increment = value / 60;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= value) {
            setCount(value);
            clearInterval(timer);
          } else {
            setCount(current);
          }
        }, 30);
        observer.disconnect();
      }
    }, {
      threshold: 0.1
    });
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, [value]);
  const formatNumber = (num: number) => {
    if (decimals > 0) {
      return num.toFixed(decimals);
    }
    return Math.floor(num).toLocaleString();
  };
  return <span ref={ref} className="font-bold">
      {prefix}{formatNumber(count)}{suffix}
    </span>;
};
export const HomeRevolutionaryResultsSection = () => {
  const { t } = useTranslation('marketing');
  const revolutionaryStats: any[] = [];
  const beforeAfterComparisons = [{
    metric: t('home.results.approvalRate'),
    before: {
      value: '20-40%',
      label: t('home.results.traditional')
    },
    after: {
      value: '95%',
      label: t('home.results.dentiPayAI')
    }
  }, {
    metric: t('home.results.decisionTime'),
    before: {
      value: '2-4 Weeks',
      label: t('home.results.manual')
    },
    after: {
      value: 'Under 24 Hours',
      label: t('home.results.preCognitive')
    }
  }, {
    metric: t('home.results.dataPoints'),
    before: {
      value: '3-5',
      label: t('home.results.basic')
    },
    after: {
      value: '50+',
      label: t('home.results.comprehensive')
    }
  }];

  const getComparisonIcon = (metric: string) => {
    if (metric === t('home.results.approvalRate')) {
      return CheckCircle;
    } else if (metric === t('home.results.decisionTime')) {
      return Zap;
    } else if (metric === t('home.results.dataPoints')) {
      return Brain;
    } else {
      return Zap;
    }
  };
  return <section className="pt-24 pb-0 bg-gradient-to-b from-surface to-background relative overflow-hidden min-h-screen flex flex-col">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="grid grid-cols-8 gap-4 h-full">
            {Array.from({
            length: 64
          }).map((_, i) => <motion.div key={i} className="bg-primary rounded-full" animate={{
            scale: [0.5, 1, 0.5],
            opacity: [0.3, 0.8, 0.3]
          }} transition={{
            duration: 3 + i % 3,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut"
          }} />)}
          </div>
        </div>
      </div>

      {/* Image and Text Container - Above Cards - Full Width Layout */}
      <div className="flex flex-col lg:flex-row items-center lg:items-center">
        {/* Image Container - Full Width to Left Edge */}
        <div className="w-full lg:w-2/5 lg:pl-0 order-2 lg:order-1">
          <img 
            src="https://res.cloudinary.com/drxvhwze4/image/upload/v1759275988/approval-on-cellphone_tmrtqp.png" 
            alt="Mobile approval interface"
            className="max-w-md w-full h-auto lg:ml-0 translate-y-[2.5%] lg:translate-y-[7.5%] -translate-x-[20%] scale-[1.1] lg:scale-[1.2]"
          />
        </div>
        
        {/* Text Container - Properly Constrained */}
        <div className="w-full lg:w-3/5 max-w-7xl lg:px-4 lg:pr-8 order-1 lg:order-2 flex items-center">
          <div className="text-left px-4 sm:px-6 lg:px-0">
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-2">
              {t('home.results.title')}
            </h2>
            
            <p className="text-xl text-muted-foreground mb-12 px-6 sm:px-8 lg:px-0">
              {t('home.results.description')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-start items-start mb-8 px-6 sm:px-8 lg:px-0">
              <Link to="/patients">
                <Button
                  className="w-64 h-12 bg-foreground text-background rounded-full hover:bg-foreground/90 font-semibold text-base px-16 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  <span>{t('home.results.ctaPatients')}</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/providers">
                <Button
                  className="w-64 h-12 bg-foreground text-background rounded-full hover:bg-foreground/90 font-semibold text-base px-16 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  <span>{t('home.results.ctaProviders')}</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Revolutionary Stats Grid */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
          {revolutionaryStats.map((stat, index) => <StaggerItem key={index}>
              <motion.div className="group relative" whileHover={{
            y: -8
          }} transition={{
            duration: 0.3,
            type: "spring",
            stiffness: 200
          }}>
                <Card className={`border-${stat.color}/30 bg-gradient-to-br from-${stat.color}/5 to-${stat.color}/10 hover:shadow-2xl hover:shadow-${stat.color}/20 transition-all duration-500 h-full`}>
                  <CardContent className="p-8 text-center h-full flex flex-col">
                    {/* Icon with Pulse Effect */}
                    <motion.div className={`p-4 bg-${stat.color}/20 rounded-2xl mx-auto mb-6 w-fit relative overflow-hidden`} whileHover={{
                  scale: 1.1
                }} transition={{
                  duration: 0.3
                }}>
                      <motion.div className="absolute inset-0 bg-white/20 rounded-2xl" animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0, 0.3, 0]
                  }} transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }} />
                      <stat.icon className={`w-8 h-8 text-${stat.color} relative z-10`} />
                    </motion.div>
                    
                    {/* Animated Counter */}
                    <div className={`text-4xl md:text-5xl font-bold text-${stat.color} mb-2 group-hover:scale-110 transition-transform duration-300`}>
                      <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} decimals={stat.decimals} />
                    </div>
                    
                    {/* Label */}
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {stat.label}
                    </h3>
                    
                    {/* Comparison */}
                    <p className={`text-sm text-${stat.color} font-medium mb-4`}>
                      {stat.comparison}
                    </p>
                    
                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
                      {stat.description}
                    </p>
                    
                    {/* Improvement Badge */}
                    <motion.div className={`mt-4 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-${stat.color}/10 border border-${stat.color}/20`} whileHover={{
                  scale: 1.05
                }}>
                      <ArrowUp className={`w-3 h-3 text-${stat.color}`} />
                      <span className={`text-xs font-bold text-${stat.color}`}>
                        {stat.improvement}
                      </span>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            </StaggerItem>)}
        </StaggerContainer>

        {/* Split-Screen Transformation Widget */}
        <ScrollReveal>

          <div className="space-y-8">
            {beforeAfterComparisons.map((comparison, index) => (
              <StaggerItem key={index}>
                <motion.div 
                  className="relative rounded-2xl border border-border bg-background shadow-lg"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                   {/* Flowing background animation */}
                   <div className="absolute inset-0 overflow-hidden pointer-events-none">
                     <motion.div 
                       className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent pointer-events-none"
                      animate={{
                        x: ['-100%', '100%']
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                        delay: index * 0.5
                      }}
                    />
                     <motion.div 
                       className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/3 to-transparent pointer-events-none"
                      animate={{
                        x: ['-100%', '100%']
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "linear",
                        delay: index * 0.7 + 1
                      }}
                    />
                  </div>
                  {/* Metric Title */}
                  <div className="text-center py-6 bg-gradient-to-r from-muted/30 to-primary/10 border-b border-border">
                    <h4 className="text-2xl font-bold text-foreground">
                      {comparison.metric}
                    </h4>
                  </div>

                  <div className="grid md:grid-cols-2 min-h-[200px] relative">
                    {/* Left Side - Old Way (Negative) */}
                    <div className="relative p-8 bg-gradient-to-br from-muted/20 to-muted/40 flex flex-col justify-center">
                      {/* Subtle negative pattern overlay */}
                      <div className="absolute inset-0 opacity-5">
                        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,hsl(var(--destructive))_0%,transparent_50%)]"></div>
                      </div>
                      
                      <div className="relative z-10 text-center">
                        <div className="flex items-center justify-center gap-2 text-muted-foreground mb-4">
                          <Clock className="w-5 h-5" />
                          <span className="text-sm font-medium">{t('home.results.legacy')}</span>
                        </div>
                        <div className="text-4xl md:text-5xl font-bold text-muted-foreground mb-3">
                          {comparison.before.value}
                        </div>
                        <div className="text-lg text-muted-foreground">
                          {comparison.before.label}
                        </div>
                      </div>
                    </div>

                    {/* Center Divider with Transformation Icon */}
                    <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 hidden md:block">
                      <motion.div 
                        className="bg-primary text-primary-foreground p-4 rounded-full shadow-xl border-4 border-background relative"
                        animate={{ 
                          scale: [1, 1.1, 1],
                          rotate: [0, 5, -5, 0]
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        {(() => {
                          const IconComponent = getComparisonIcon(comparison.metric);
                          return <IconComponent className="w-6 h-6" />;
                        })()}
                      </motion.div>
                    </div>

                    {/* Right Side - New Way (Positive) */}
                    <div className="relative p-8 bg-gradient-to-br from-primary/30 to-primary/40 flex flex-col justify-center border-l border-border md:border-l-2 md:border-l-primary/30">
                      {/* Positive pattern overlay */}
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,hsl(var(--primary))_0%,transparent_50%)]"></div>
                      </div>
                      
                      <div className="relative z-10 text-center">
                        <div className="flex items-center justify-center gap-2 text-slate-700 mb-4">
                          <Sparkles className="w-5 h-5" />
                          <span className="text-sm font-bold">{t('home.results.dentiPaySolution')}</span>
                        </div>
                        <div className="text-4xl md:text-5xl font-bold text-slate-800 mb-3">
                          {comparison.after.value}
                        </div>
                        <div className="text-lg text-slate-700 font-medium">
                          {comparison.after.label}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </div>
        </ScrollReveal>

        {/* Bottom Impact Statement with Image */}
        <div className="mt-auto pt-16 min-h-[500px]">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-end">
              {/* Text Container - Left Side - Positioned higher */}
              <div className="w-full lg:w-3/5 max-w-7xl lg:px-4 lg:pl-8 order-1 lg:order-1 flex items-start pt-8 min-h-[400px] pb-16">
                <div className="text-left px-4 sm:px-6 lg:px-0">
                  <h3 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                    {t('home.results.industryTitle')}
                  </h3>
                  
                  <p className="text-xl text-muted-foreground mb-8 px-6 sm:px-8 lg:px-0">
                    {t('home.results.industryDescription')}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-6 text-lg text-foreground px-6 sm:px-8 lg:px-0">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-foreground" />
                      <span>{t('home.results.realPatients')}</span>
                    </div>
                    <div className="w-1 h-1 bg-muted-foreground rounded-full hidden sm:block"></div>
                    <div className="flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-foreground" />
                      <span>{t('home.results.realPractices')}</span>
                    </div>
                    <div className="w-1 h-1 bg-muted-foreground rounded-full hidden sm:block"></div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-foreground" />
                      <span>{t('home.results.realTransformation')}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Image Container - Right Side - Flush with bottom */}
              <div className="w-full lg:w-2/5 lg:pr-0 order-2 lg:order-2 flex items-end justify-end">
                <img 
                  src={maleDentistImage} 
                  alt="Professional male dentist"
                  className="max-w-md w-full h-auto transform scale-x-[-1] block object-bottom"
                  style={{ marginBottom: '0px' }}
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>;
};