import type { Chapter } from '../domain/chapter'

// 第2-10章知识点种子数据（来源：课件《C程序设计》第2-10章，优先级为复习分析结论）
export const chapters: Chapter[] = [
  {
    id: '2',
    order: 2,
    title: '数据的存储与运算',
    sections: [
      {
        id: '2.1',
        title: '数据是怎样存储的',
        knowledgePoints: [
          { id: 'k2-01', title: '计算机以二进制存储信息', priority: 'P2', source: 'courseware' },
          { id: 'k2-02', title: '位(bit)、字节(byte)、地址', priority: 'P2', source: 'courseware' },
          { id: 'k2-03', title: '整数按二进制、负数按补码存放', priority: 'P2', source: 'courseware' },
          { id: 'k2-04', title: '实数按指数形式存放', priority: 'P2', source: 'courseware' },
          { id: 'k2-05', title: '字符按ASCII码存放', priority: 'P2', source: 'courseware' },
        ],
      },
      {
        id: '2.2',
        title: '整型数据的运算与分析',
        knowledgePoints: [
          { id: 'k2-06', title: '常量与变量', priority: 'P1', source: 'courseware' },
          { id: 'k2-07', title: '变量名/地址/值的区别', priority: 'P1', source: 'courseware' },
          { id: 'k2-08', title: '变量命名规则(字母/下划线开头)', priority: 'P1', source: 'courseware' },
          { id: 'k2-09', title: '变量先定义后使用', priority: 'P0', source: 'courseware' },
          { id: 'k2-10', title: '整型常量三种进制(10/8/16)', priority: 'P2', source: 'courseware' },
        ],
      },
      {
        id: '2.3',
        title: '实型数据的运算与分析',
        knowledgePoints: [
          { id: 'k2-11', title: '实型常量两种形式(小数/指数)', priority: 'P1', source: 'courseware' },
          { id: 'k2-12', title: '实型变量(float/double/long double)', priority: 'P1', source: 'courseware' },
          { id: 'k2-13', title: '舍入误差(有效位数有限)', priority: 'P2', source: 'courseware' },
        ],
      },
      {
        id: '2.4',
        title: '字符型数据的运算',
        knowledgePoints: [
          { id: 'k2-14', title: '字符常量(单撇号)', priority: 'P1', source: 'courseware' },
          { id: 'k2-15', title: '转义字符(\\n \\0 \\t 等)', priority: 'P1', source: 'courseware' },
          { id: 'k2-16', title: '字符与整型通用(a 与 97 等价)', priority: 'P1', source: 'courseware' },
          { id: 'k2-17', title: '大小写转换(ASCII ±32)', priority: 'P1', source: 'courseware' },
          { id: 'k2-18', title: '字符串常量(双撇号)与字符常量区别', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '2.5',
        title: '符号常量',
        knowledgePoints: [
          { id: 'k2-19', title: '#define 定义符号常量(非语句、无分号)', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '2.6',
        title: '算术运算符和算术表达式',
        knowledgePoints: [
          { id: 'k2-20', title: '算术运算符 + - * / %', priority: 'P1', source: 'courseware' },
          { id: 'k2-21', title: '整数除法与向零取整(5/3=1)', priority: 'P1', source: 'courseware' },
          { id: 'k2-22', title: '自增自减(++i 与 i++)', priority: 'P0', source: 'courseware' },
          { id: 'k2-23', title: '混合运算类型转换', priority: 'P1', source: 'courseware' },
          { id: 'k2-24', title: '强制类型转换(类型)(表达式)', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '2.7',
        title: 'C运算符和C表达式',
        knowledgePoints: [
          { id: 'k2-25', title: '13类C运算符总览', priority: 'P1', source: 'courseware' },
          { id: 'k2-26', title: '5种C表达式(含逗号表达式)', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '2.8',
        title: '提高部分',
        knowledgePoints: [
          { id: 'k2-27', title: '运算符优先级与结合性', priority: 'P0', source: 'courseware' },
          { id: 'k2-28', title: '补码求法(原码→反码→加1)', priority: 'P2', source: 'courseware' },
          { id: 'k2-29', title: '6种整型变量(signed/unsigned)', priority: 'P2', source: 'courseware' },
        ],
      },
    ],
  },
  {
    id: '3',
    order: 3,
    title: '最简单的C程序设计——顺序程序设计',
    sections: [
      {
        id: '3.1',
        title: '算法是程序的灵魂',
        knowledgePoints: [
          { id: 'k3-01', title: '算法 + 数据结构 = 程序', priority: 'P1', source: 'courseware' },
          { id: 'k3-02', title: '四种算法表示法', priority: 'P2', source: 'courseware' },
        ],
      },
      {
        id: '3.2',
        title: '程序的三种基本结构',
        knowledgePoints: [
          { id: 'k3-03', title: '顺序/选择/循环三种基本结构', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '3.3',
        title: 'C语句综述',
        knowledgePoints: [
          { id: 'k3-04', title: '5类C语句', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '3.4',
        title: '赋值表达式和赋值语句',
        knowledgePoints: [
          { id: 'k3-05', title: '赋值运算符与赋值表达式', priority: 'P1', source: 'courseware' },
          { id: 'k3-06', title: '复合赋值运算符(a+=3)', priority: 'P1', source: 'courseware' },
          { id: 'k3-07', title: '赋值语句(表达式+分号)', priority: 'P1', source: 'courseware' },
          { id: 'k3-08', title: '变量赋初值', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '3.5',
        title: '数据输入输出的概念',
        knowledgePoints: [
          { id: 'k3-09', title: '输入输出由库函数实现(非关键字)', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '3.6',
        title: '字符数据的输入输出',
        knowledgePoints: [
          { id: 'k3-10', title: 'putchar / getchar', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '3.7',
        title: '简单的格式输入与输出',
        knowledgePoints: [
          { id: 'k3-11', title: 'printf 格式符(d/c/s/f/e)', priority: 'P0', source: 'courseware' },
          { id: 'k3-12', title: 'scanf 地址表列', priority: 'P0', source: 'courseware' },
          { id: 'k3-13', title: 'double 用 %lf、float 用 %f', priority: 'P0', source: 'courseware' },
          { id: 'k3-14', title: 'scanf 传地址 &x、数组名不加 &', priority: 'P0', source: 'courseware' },
          { id: 'k3-15', title: 'float 6~7位 / double 15~16位有效位', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '3.8',
        title: '顺序结构程序设计举例',
        knowledgePoints: [
          { id: 'k3-16', title: '三角形面积/大小写/一元二次方程', priority: 'P1', source: 'courseware' },
          { id: 'k3-17', title: '数学函数 sqrt 需 #include <math.h>', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '3.9',
        title: '提高部分',
        knowledgePoints: [
          { id: 'k3-18', title: '有符号/无符号赋值失真', priority: 'P2', source: 'courseware' },
          { id: 'k3-19', title: '输出格式控制(%md/%o/%x/%u 等)', priority: 'P2', source: 'courseware' },
          { id: 'k3-20', title: 'C++ cin/cout、// 注释', priority: 'P2', source: 'courseware' },
        ],
      },
    ],
  },
  {
    id: '4',
    order: 4,
    title: '选择结构程序设计',
    sections: [
      {
        id: '4.1',
        title: '条件判断',
        knowledgePoints: [
          { id: 'k4-01', title: '6种关系运算符及优先级', priority: 'P0', source: 'courseware' },
          { id: 'k4-02', title: '关系表达式值(真=1 假=0)', priority: 'P0', source: 'courseware' },
          { id: 'k4-03', title: '逻辑运算符 && || ! 及真值表', priority: 'P0', source: 'courseware' },
          { id: 'k4-04', title: '逻辑运算优先级(! > 算术 > 关系 > &&||)', priority: 'P1', source: 'courseware' },
          { id: 'k4-05', title: '非0为真、0为假', priority: 'P1', source: 'courseware' },
          { id: 'k4-06', title: '1<x<10 与 1<x&&x<10', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '4.2',
        title: '用if语句实现选择结构',
        knowledgePoints: [
          { id: 'k4-07', title: 'if 两种形式(有/无 else)', priority: 'P0', source: 'courseware' },
          { id: 'k4-08', title: 'else 可省略', priority: 'P0', source: 'courseware' },
          { id: 'k4-09', title: '嵌套if与else配对规则', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '4.3',
        title: '利用switch语句实现多分支',
        knowledgePoints: [
          { id: 'k4-10', title: 'switch 一般形式与 case 常量', priority: 'P0', source: 'courseware' },
          { id: 'k4-11', title: 'case 后须为编译期整型常量', priority: 'P0', source: 'courseware' },
          { id: 'k4-12', title: '无 break 的贯穿现象', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '4.4',
        title: '程序综合举例',
        knowledgePoints: [
          { id: 'k4-13', title: '闰年条件(&&/||组合)', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '4.5',
        title: '提高部分',
        knowledgePoints: [
          { id: 'k4-14', title: '条件运算符 ?:(三目)', priority: 'P0', source: 'courseware' },
        ],
      },
    ],
  },
  {
    id: '5',
    order: 5,
    title: '循环结构程序设计',
    sections: [
      {
        id: '5.1',
        title: '程序中需要用循环结构',
        knowledgePoints: [
          { id: 'k5-01', title: '循环体与循环结束条件', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '5.2',
        title: '用while和do…while实现循环',
        knowledgePoints: [
          { id: 'k5-02', title: 'while(先判断后执行)', priority: 'P0', source: 'courseware' },
          { id: 'k5-03', title: 'do…while(先执行后判断)', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '5.3',
        title: '用for语句实现循环',
        knowledgePoints: [
          { id: 'k5-04', title: 'for 三表达式与执行过程', priority: 'P0', source: 'courseware' },
          { id: 'k5-05', title: 'for 与 while 等价转换', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '5.4',
        title: '循环的嵌套',
        knowledgePoints: [
          { id: 'k5-06', title: '循环嵌套(三种循环互嵌)', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '5.5',
        title: '提前结束循环',
        knowledgePoints: [
          { id: 'k5-07', title: 'break 退出循环/switch', priority: 'P0', source: 'courseware' },
          { id: 'k5-08', title: 'continue 结束本次循环', priority: 'P0', source: 'courseware' },
          { id: 'k5-09', title: 'continue 与 break 的区别', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '5.6',
        title: '几种循环的比较',
        knowledgePoints: [
          { id: 'k5-10', title: '三种循环可互相代替', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '5.7',
        title: '程序举例',
        knowledgePoints: [
          { id: 'k5-11', title: '累加/累乘初值与循环边界', priority: 'P0', source: 'courseware' },
          { id: 'k5-12', title: 'Fibonacci 递推', priority: 'P0', source: 'courseware' },
          { id: 'k5-13', title: '素数判断(sqrt 优化)', priority: 'P1', source: 'courseware' },
          { id: 'k5-14', title: '译密码(字母加4)', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '5.8',
        title: '提高部分',
        knowledgePoints: [
          { id: 'k5-15', title: 'while与do…while首次条件真假差异', priority: 'P2', source: 'courseware' },
          { id: 'k5-16', title: 'for 语句省略表达式等灵活形式', priority: 'P2', source: 'courseware' },
        ],
      },
    ],
  },
  {
    id: '6',
    order: 6,
    title: '利用数组处理批量数据',
    sections: [
      {
        id: '6.1',
        title: '为什么要用数组',
        knowledgePoints: [
          { id: 'k6-01', title: '数组定义与下标从0起', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '6.2',
        title: '定义和引用一维数组',
        knowledgePoints: [
          { id: 'k6-02', title: '数组长度须为常量表达式', priority: 'P1', source: 'courseware' },
          { id: 'k6-03', title: '一维数组初始化(补0/省略长度)', priority: 'P0', source: 'courseware' },
          { id: 'k6-04', title: '起泡排序', priority: 'P1', source: 'courseware' },
          { id: 'k6-05', title: '选择排序(找最小下标+交换)', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '6.3',
        title: '二维数组的定义和引用',
        knowledgePoints: [
          { id: 'k6-06', title: '二维数组定义与按行存储', priority: 'P1', source: 'courseware' },
          { id: 'k6-07', title: '二维数组初始化(省第一维)', priority: 'P0', source: 'courseware' },
          { id: 'k6-08', title: '矩阵转置 b[j][i]=a[i][j]', priority: 'P1', source: 'courseware' },
          { id: 'k6-09', title: '打擂台求最大值', priority: 'P1', source: 'courseware' },
          { id: 'k6-10', title: '主对角线 a[i][i]', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '6.4',
        title: '字符数组',
        knowledgePoints: [
          { id: 'k6-11', title: '字符数组定义与初始化', priority: 'P0', source: 'courseware' },
          { id: 'k6-12', title: '字符串结束标志 \\0', priority: 'P0', source: 'courseware' },
          { id: 'k6-13', title: 'char str[]="C" 自动补 \\0', priority: 'P0', source: 'courseware' },
          { id: 'k6-14', title: '字符串输入输出(%c/%s)', priority: 'P1', source: 'courseware' },
          { id: 'k6-15', title: '字符串函数 gets/puts', priority: 'P1', source: 'courseware' },
          { id: 'k6-16', title: 'strcat 字符串连接', priority: 'P0', source: 'courseware' },
          { id: 'k6-17', title: 'strcpy 字符串复制', priority: 'P1', source: 'courseware' },
          { id: 'k6-18', title: 'strcmp 字符串比较', priority: 'P1', source: 'courseware' },
          { id: 'k6-19', title: 'strlen 测长(不计 \\0)', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '6.5',
        title: '提高部分',
        knowledgePoints: [
          { id: 'k6-20', title: '二维数组作特殊一维数组', priority: 'P2', source: 'courseware' },
          { id: 'k6-21', title: 'strncpy/strlwr/strupr', priority: 'P2', source: 'courseware' },
        ],
      },
    ],
  },
  {
    id: '7',
    order: 7,
    title: '用函数实现模块化程序设计',
    sections: [
      {
        id: '7.1',
        title: '函数是什么',
        knowledgePoints: [
          { id: 'k7-01', title: '函数=功能；模块化设计', priority: 'P0', source: 'courseware' },
          { id: 'k7-02', title: '一个程序可含多个自定义函数', priority: 'P0', source: 'courseware' },
          { id: 'k7-03', title: 'main 由系统调用、函数不可嵌套定义', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '7.2',
        title: '函数的定义和调用',
        knowledgePoints: [
          { id: 'k7-04', title: '有参/无参函数定义', priority: 'P1', source: 'courseware' },
          { id: 'k7-05', title: '函数返回类型', priority: 'P0', source: 'courseware' },
          { id: 'k7-06', title: '三种调用方式(语句/表达式/参数)', priority: 'P1', source: 'courseware' },
          { id: 'k7-07', title: '形参实参与值传递', priority: 'P0', source: 'courseware' },
          { id: 'k7-08', title: 'return 可用于任何函数', priority: 'P0', source: 'courseware' },
          { id: 'k7-09', title: '函数声明/原型 int max(int,int)', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '7.3',
        title: '嵌套调用和递归调用',
        knowledgePoints: [
          { id: 'k7-10', title: '函数嵌套调用', priority: 'P1', source: 'courseware' },
          { id: 'k7-11', title: '递归调用(需结束条件)', priority: 'P1', source: 'courseware' },
          { id: 'k7-12', title: '递归求 n! / 年龄 age(n)', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '7.4',
        title: '数组作为函数参数',
        knowledgePoints: [
          { id: 'k7-13', title: '数组元素作函数实参', priority: 'P1', source: 'courseware' },
          { id: 'k7-14', title: '数组名作参数(传首地址)', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '7.5',
        title: '变量的作用域和生存期',
        knowledgePoints: [
          { id: 'k7-15', title: '局部变量(函数/复合语句内)', priority: 'P0', source: 'courseware' },
          { id: 'k7-16', title: '全局变量(同名屏蔽)', priority: 'P1', source: 'courseware' },
          { id: 'k7-17', title: '静态/动态存储方式', priority: 'P1', source: 'courseware' },
          { id: 'k7-18', title: 'auto 自动变量', priority: 'P1', source: 'courseware' },
          { id: 'k7-19', title: 'static 局部变量(调用后保留)', priority: 'P0', source: 'courseware' },
          { id: 'k7-20', title: 'register 寄存器变量', priority: 'P2', source: 'courseware' },
          { id: 'k7-21', title: 'extern 扩展作用域', priority: 'P2', source: 'courseware' },
        ],
      },
      {
        id: '7.6',
        title: '内部函数和外部函数',
        knowledgePoints: [
          { id: 'k7-22', title: '内部函数 static / 外部函数 extern', priority: 'P2', source: 'courseware' },
        ],
      },
      {
        id: '7.7',
        title: '提高部分',
        knowledgePoints: [
          { id: 'k7-23', title: '实参求值顺序不确定', priority: 'P2', source: 'courseware' },
          { id: 'k7-24', title: 'Hanoi 塔递归', priority: 'P2', source: 'courseware' },
        ],
      },
    ],
  },
  {
    id: '8',
    order: 8,
    title: '善于使用指针',
    sections: [
      {
        id: '8.1',
        title: '什么是指针',
        knowledgePoints: [
          { id: 'k8-01', title: '指针=地址；指针变量=存放地址的变量', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '8.2',
        title: '指针变量',
        knowledgePoints: [
          { id: 'k8-02', title: '定义指针变量(基类型)', priority: 'P1', source: 'courseware' },
          { id: 'k8-03', title: '& 取地址、* 解引用', priority: 'P0', source: 'courseware' },
          { id: 'k8-04', title: '*p 等价所指变量', priority: 'P0', source: 'courseware' },
          { id: 'k8-05', title: '指针作函数参数(swap)', priority: 'P1', source: 'courseware' },
          { id: 'k8-06', title: '未初始化指针解引用=未定义行为', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '8.3',
        title: '通过指针引用数组',
        knowledgePoints: [
          { id: 'k8-07', title: '数组名=首元素地址', priority: 'P1', source: 'courseware' },
          { id: 'k8-08', title: '下标法 a[i] 与指针法 *(a+i)', priority: 'P1', source: 'courseware' },
          { id: 'k8-09', title: '指针运算(p+1、指针相减)', priority: 'P0', source: 'courseware' },
          { id: 'k8-10', title: 'p-a = 下标之差', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '8.4',
        title: '通过指针引用字符串',
        knowledgePoints: [
          { id: 'k8-11', title: '字符指针指向字符串', priority: 'P0', source: 'courseware' },
          { id: 'k8-12', title: '字符指针偏移 *(p+1)', priority: 'P0', source: 'courseware' },
          { id: 'k8-13', title: '字符指针遍历字符串(*p!=\\0)', priority: 'P0', source: 'courseware' },
          { id: 'k8-14', title: '字符指针作函数参数', priority: 'P1', source: 'courseware' },
          { id: 'k8-15', title: '字符数组与字符指针的区别', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '8.5',
        title: '提高部分',
        knowledgePoints: [
          { id: 'k8-16', title: '指针使用技巧', priority: 'P2', source: 'courseware' },
          { id: 'k8-17', title: '多维数组指针 int (*p)[4]', priority: 'P2', source: 'courseware' },
          { id: 'k8-18', title: '指向函数的指针', priority: 'P2', source: 'courseware' },
          { id: 'k8-19', title: '返回指针值的函数', priority: 'P2', source: 'courseware' },
          { id: 'k8-20', title: '指针数组 int *p[4]', priority: 'P2', source: 'courseware' },
          { id: 'k8-21', title: '多重指针 char **p', priority: 'P2', source: 'courseware' },
        ],
      },
    ],
  },
  {
    id: '9',
    order: 9,
    title: '使用结构体类型处理组合数据',
    sections: [
      {
        id: '9.1',
        title: '定义和使用结构体变量',
        knowledgePoints: [
          { id: 'k9-01', title: '结构体类型声明', priority: 'P1', source: 'courseware' },
          { id: 'k9-02', title: '定义结构体变量3种方式', priority: 'P1', source: 'courseware' },
          { id: 'k9-03', title: '成员引用 stu.num', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '9.2',
        title: '结构体数组',
        knowledgePoints: [
          { id: 'k9-04', title: '结构体数组定义与初始化', priority: 'P0', source: 'courseware' },
          { id: 'k9-05', title: '结构体数组按成员排序', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '9.3',
        title: '结构体指针',
        knowledgePoints: [
          { id: 'k9-06', title: '结构体指针 -> 运算符', priority: 'P0', source: 'courseware' },
          { id: 'k9-07', title: '成员访问三种等价形式', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '9.4',
        title: '结构体作函数参数',
        knowledgePoints: [
          { id: 'k9-08', title: '结构体作参数3种方式', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '9.5',
        title: '用指针处理链表',
        knowledgePoints: [
          { id: 'k9-09', title: '链表概念', priority: 'P2', source: 'courseware' },
          { id: 'k9-10', title: '静态链表', priority: 'P2', source: 'courseware' },
          { id: 'k9-11', title: '动态链表(malloc)', priority: 'P2', source: 'courseware' },
        ],
      },
      {
        id: '9.6',
        title: '提高部分',
        knowledgePoints: [
          { id: 'k9-12', title: '共用体 union', priority: 'P2', source: 'courseware' },
          { id: 'k9-13', title: '枚举 enum(整型常量、从0递增)', priority: 'P0', source: 'courseware' },
        ],
      },
    ],
  },
  {
    id: '10',
    order: 10,
    title: '利用文件保存数据',
    sections: [
      {
        id: '10.1',
        title: 'C文件的有关概念',
        knowledgePoints: [
          { id: 'k10-01', title: '文件概念(数据文件/流式文件)', priority: 'P1', source: 'courseware' },
          { id: 'k10-02', title: 'ASCII文件与二进制文件', priority: 'P1', source: 'courseware' },
          { id: 'k10-03', title: '文件指针 FILE *fp', priority: 'P1', source: 'courseware' },
        ],
      },
      {
        id: '10.2',
        title: '文件的打开与关闭',
        knowledgePoints: [
          { id: 'k10-04', title: 'fopen 打开文件(r/w/a等)', priority: 'P0', source: 'courseware' },
          { id: 'k10-05', title: '"w" 模式(清空+不存在则建)', priority: 'P0', source: 'courseware' },
          { id: 'k10-06', title: 'fclose 关闭文件', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '10.3',
        title: '文件的顺序读写',
        knowledgePoints: [
          { id: 'k10-07', title: 'fgetc / fputc 读写字符', priority: 'P1', source: 'courseware' },
          { id: 'k10-08', title: 'fgets / fputs 读写字符串', priority: 'P1', source: 'courseware' },
          { id: 'k10-09', title: 'fprintf / fscanf 格式化读写', priority: 'P0', source: 'courseware' },
          { id: 'k10-10', title: 'fread / fwrite 二进制读写', priority: 'P1', source: 'courseware' },
          { id: 'k10-11', title: 'fscanf 成功读一个整数返回1', priority: 'P0', source: 'courseware' },
        ],
      },
      {
        id: '10.4',
        title: '文件的随机读写',
        knowledgePoints: [
          { id: 'k10-12', title: 'rewind / fseek / ftell 定位', priority: 'P2', source: 'courseware' },
        ],
      },
      {
        id: '10.5',
        title: '提高部分',
        knowledgePoints: [
          { id: 'k10-13', title: 'stdin/stdout/stderr 系统文件指针', priority: 'P2', source: 'courseware' },
          { id: 'k10-14', title: '回车换行符转换', priority: 'P2', source: 'courseware' },
          { id: 'k10-15', title: 'ferror / clearerr 出错检测', priority: 'P2', source: 'courseware' },
        ],
      },
    ],
  },
]

export function getChapter(id: string): Chapter | undefined {
  return chapters.find((c) => c.id === id)
}
