import React from 'react';

function InnoDB({t}) {
  return (
    <g>
      {/* 缓冲池中更新的数据页、重做日志、行版本回溯 */}
      <rect x="364" y="244" width="257" height="191" rx="8" fill="url(#middleware-gradient)" stroke="#88755d"/>
      <text x="493" y="274" fontSize="18" fontWeight="600" textAnchor="middle" fill="#e3c48e" data-width="236">{t("缓冲池  Buffer Pool")}</text>
      <rect x="382" y="294" width="40" height="48" rx="6" fill="#222020" stroke="#70665b"/>
      <path d="M390 303h23 M390 332h23" stroke="#50483e" strokeWidth="1.3" fill="none"/>
      <text x="402" y="323" fontSize="16" fontWeight="400" textAnchor="middle" fill="#f2ede3">17</text>
      <rect x="427" y="294" width="40" height="48" rx="6" fill="#392f23" stroke="#e3c48e"/>
      <path d="M435 303h23 M435 332h23" stroke="#aa9067" strokeWidth="1.3" fill="none"/>
      <text x="447" y="323" fontSize="16" fontWeight="400" textAnchor="middle" fill="#e3c48e">42</text>
      <rect x="472" y="294" width="40" height="48" rx="6" fill="#222020" stroke="#70665b"/>
      <path d="M480 303h23 M480 332h23" stroke="#50483e" strokeWidth="1.3" fill="none"/>
      <text x="492" y="323" fontSize="16" fontWeight="400" textAnchor="middle" fill="#f2ede3">8</text>
      <rect x="517" y="294" width="40" height="48" rx="6" fill="#222020" stroke="#70665b"/>
      <path d="M525 303h23 M525 332h23" stroke="#50483e" strokeWidth="1.3" fill="none"/>
      <text x="537" y="323" fontSize="16" fontWeight="400" textAnchor="middle" fill="#f2ede3">33</text>
      <rect x="562" y="294" width="40" height="48" rx="6" fill="#222020" stroke="#70665b"/>
      <path d="M570 303h23 M570 332h23" stroke="#50483e" strokeWidth="1.3" fill="none"/>
      <text x="582" y="323" fontSize="16" fontWeight="400" textAnchor="middle" fill="#f2ede3">25</text>
      <path d="M517 288v61" stroke="#aa9067" strokeWidth="1.3" fill="none" strokeDasharray="3 4"/>
      <text x="447" y="366" fontSize="15" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="94">{t("新生区")}</text>
      <text x="562" y="366" fontSize="15" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="98">{t("老生区")}</text>
      <path d="M384 382H601" stroke="#53493e" strokeWidth="1.3" fill="none"/>
      <circle cx="407" cy="406" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="407" cy="406" r="3.2" fill="#e3c48e"/>
      <text x="507" y="412" fontSize="15" fontWeight="400" textAnchor="middle" fill="#f2ede3" data-width="205">{t("更新第 42 页中的记录")}</text>
      <path d="M621 284H749" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M621 391H749" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <text x="686" y="270" fontSize="15" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="115">{t("记录修改")}</text>
      <text x="686" y="378" fontSize="15" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="115">{t("保留旧版本")}</text>
      <rect x="753" y="231" width="346" height="101" rx="8" fill="url(#middleware-gradient)" stroke="#88755d"/>
      <text x="770" y="257" fontSize="17" fontWeight="600" textAnchor="start" fill="#e3c48e">Redo Log</text>
      <text x="1080" y="257" fontSize="15" fontWeight="400" textAnchor="end" fill="#bcb6ae" data-width="97">{t("组提交")}</text>
      <rect x="771" y="278" width="48" height="34" rx="8" fill="#222020" stroke="#70665b"/>
      <text x="795" y="300.5" fontSize="15" fontWeight="500" textAnchor="middle" fill="#f2ede3">T1</text>
      <rect x="827" y="278" width="48" height="34" rx="8" fill="#222020" stroke="#70665b"/>
      <text x="851" y="300.5" fontSize="15" fontWeight="500" textAnchor="middle" fill="#f2ede3">T2</text>
      <rect x="883" y="278" width="48" height="34" rx="8" fill="#222020" stroke="#70665b"/>
      <text x="907" y="300.5" fontSize="15" fontWeight="500" textAnchor="middle" fill="#f2ede3">T3</text>
      <path d="M933 295H982" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <rect x="987" y="278" width="98" height="34" rx="8" fill="#392f23" stroke="#e3c48e"/>
      <text x="1036" y="300.5" fontSize="15" fontWeight="500" textAnchor="middle" fill="#e3c48e" data-width="85">{t("一次刷盘")}</text>
      <rect x="753" y="351" width="346" height="101" rx="8" fill="url(#middleware-gradient)" stroke="#88755d"/>
      <text x="770" y="378" fontSize="17" fontWeight="600" textAnchor="start" fill="#e3c48e">Undo Log</text>
      <text x="1080" y="378" fontSize="15" fontWeight="400" textAnchor="end" fill="#bcb6ae" data-width="155">{t("MVCC 可见性判断")}</text>
      <rect x="770" y="399" width="84" height="34" rx="8" fill="#222020" stroke="#70665b"/>
      <text x="812" y="421.5" fontSize="15" fontWeight="500" textAnchor="middle" fill="#f2ede3" data-width="78">{t("当前版本")}</text>
      <path d="M855 416H883" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <rect x="886" y="399" width="80" height="34" rx="8" fill="#222020" stroke="#70665b"/>
      <text x="926" y="421.5" fontSize="15" fontWeight="500" textAnchor="middle" fill="#f2ede3" data-width="75">{t("旧版本")}</text>
      <path d="M967 416H992" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <rect x="995" y="399" width="90" height="34" rx="8" fill="#392f23" stroke="#e3c48e"/>
      <text x="1040" y="421.5" fontSize="15" fontWeight="500" textAnchor="middle" fill="#e3c48e" data-width="84">{t("可见版本")}</text>
      <text x="493" y="461" fontSize="15" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="240">{t("改进的 LRU 链表")}</text>
    </g>
  );
}

function PageSplit({t}) {
  return (
    <g>
      {/* 示意每个叶页最多容纳三个键，插入 25 后分裂 */}
      <text x="511" y="253" fontSize="18" fontWeight="600" textAnchor="middle" fill="#e3c48e" data-width="180">{t("拆分前")}</text>
      <text x="921" y="253" fontSize="18" fontWeight="600" textAnchor="middle" fill="#e3c48e" data-width="180">{t("拆分后")}</text>
      <rect x="471" y="282" width="80" height="34" rx="8" fill="#222020" stroke="#70665b"/>
      <text x="511" y="304.5" fontSize="15" fontWeight="500" textAnchor="middle" fill="#f2ede3">40</text>
      <rect x="866" y="282" width="110" height="34" rx="8" fill="#392f23" stroke="#e3c48e"/>
      <text x="894" y="305" fontSize="16" fontWeight="500" textAnchor="middle" fill="#e3c48e">25</text>
      <text x="949" y="305" fontSize="16" fontWeight="500" textAnchor="middle" fill="#e3c48e">40</text>
      <path d="M921 283v32" stroke="#aa9067" strokeWidth="1.3" fill="none"/>
      <path d="M491 316v22H435v38" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M531 316v22H609v38" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M885 316v23H792v37" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M921 316v60" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M957 316v23H1050v37" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <rect x="364.5" y="379" width="141" height="42" rx="8" fill="#222020" stroke="#88755d"/>
      <text x="388" y="406" fontSize="18" fontWeight="500" textAnchor="middle" fill="#f2ede3">10</text>
      <path d="M411.5 380v40" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <text x="435" y="406" fontSize="18" fontWeight="500" textAnchor="middle" fill="#f2ede3">20</text>
      <path d="M458.5 380v40" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <text x="482" y="406" fontSize="18" fontWeight="500" textAnchor="middle" fill="#f2ede3">30</text>
      <rect x="562" y="379" width="94" height="42" rx="8" fill="#222020" stroke="#88755d"/>
      <text x="585.5" y="406" fontSize="18" fontWeight="500" textAnchor="middle" fill="#f2ede3">40</text>
      <path d="M609 380v40" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <text x="632.5" y="406" fontSize="18" fontWeight="500" textAnchor="middle" fill="#f2ede3">50</text>
      <rect x="745" y="379" width="94" height="42" rx="8" fill="#222020" stroke="#88755d"/>
      <text x="768.5" y="406" fontSize="18" fontWeight="500" textAnchor="middle" fill="#f2ede3">10</text>
      <path d="M792 380v40" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <text x="815.5" y="406" fontSize="18" fontWeight="500" textAnchor="middle" fill="#f2ede3">20</text>
      <rect x="874" y="379" width="94" height="42" rx="8" fill="#222020" stroke="#88755d"/>
      <rect x="876" y="381" width="43" height="38" rx="6" fill="#392f23" stroke="#e3c48e"/>
      <text x="897.5" y="406" fontSize="18" fontWeight="500" textAnchor="middle" fill="#e3c48e">25</text>
      <path d="M921 380v40" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <text x="944.5" y="406" fontSize="18" fontWeight="500" textAnchor="middle" fill="#f2ede3">30</text>
      <rect x="1003" y="379" width="94" height="42" rx="8" fill="#222020" stroke="#88755d"/>
      <text x="1026.5" y="406" fontSize="18" fontWeight="500" textAnchor="middle" fill="#f2ede3">40</text>
      <path d="M1050 380v40" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <text x="1073.5" y="406" fontSize="18" fontWeight="500" textAnchor="middle" fill="#f2ede3">50</text>
      <path d="M506 400H559" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M840 400H871" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M969 400H1000" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <text x="706" y="294" fontSize="17" fontWeight="600" textAnchor="middle" fill="#e3c48e" data-width="115">{t("插入 25")}</text>
      <path d="M648 310H764" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <circle cx="706" cy="310" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="706" cy="310" r="3.2" fill="#e3c48e"/>
      <text x="511" y="456" fontSize="15" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="205">{t("左侧叶页已满")}</text>
      <text x="921" y="456" fontSize="15" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="350">{t("新右页的最小键 25 成为父页分隔键")}</text>
    </g>
  );
}

function Locks({t}) {
  return (
    <g>
      {/* 索引键示例，空心端点表示不包含该键 */}
      <text x="550" y="251" fontSize="18" fontWeight="600" textAnchor="middle" fill="#f2ede3">10</text>
      <path d="M550 263V421" stroke="#52483e" strokeWidth="1.3" fill="none" strokeDasharray="3 5"/>
      <text x="731" y="251" fontSize="18" fontWeight="600" textAnchor="middle" fill="#f2ede3">20</text>
      <path d="M731 263V421" stroke="#52483e" strokeWidth="1.3" fill="none" strokeDasharray="3 5"/>
      <text x="912" y="251" fontSize="18" fontWeight="600" textAnchor="middle" fill="#f2ede3">30</text>
      <path d="M912 263V421" stroke="#52483e" strokeWidth="1.3" fill="none" strokeDasharray="3 5"/>
      <text x="421" y="251" fontSize="15" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="135">{t("锁类型")}</text>
      <text x="1030" y="251" fontSize="15" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="140">{t("锁定范围")}</text>
      <path d="M367 262H1097M367 426H1097" stroke="#504840" strokeWidth="1.3" fill="none"/>
      <text x="421" y="299" fontSize="17" fontWeight="500" textAnchor="middle" fill="#f2ede3" data-width="120">{t("记录锁")}</text>
      <path d="M500 293H960" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <circle cx="550" cy="293" r="3.5" fill="#887d6d"/>
      <circle cx="731" cy="293" r="10" fill="#e3c48e" opacity=".13"/>
      <circle cx="731" cy="293" r="6" fill="#e3c48e"/>
      <circle cx="912" cy="293" r="3.5" fill="#887d6d"/>
      <text x="1030" y="299" fontSize="18" fontWeight="500" textAnchor="middle" fill="#e3c48e" data-width="90">{t("仅 20")}</text>
      <text x="421" y="351" fontSize="17" fontWeight="500" textAnchor="middle" fill="#f2ede3" data-width="120">{t("间隙锁")}</text>
      <path d="M500 345H960" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <rect x="550" y="338" width="181" height="14" rx="7" fill="#e3c48e" stroke="none" opacity=".13"/>
      <path d="M550 345H731" stroke="#e3c48e" strokeWidth="1.3" fill="none"/>
      <circle cx="550" cy="345" r="5.5" fill="#191818" stroke="#e3c48e" strokeWidth="1.6"/>
      <circle cx="731" cy="345" r="5.5" fill="#191818" stroke="#e3c48e" strokeWidth="1.6"/>
      <circle cx="912" cy="345" r="3.5" fill="#887d6d"/>
      <text x="1030" y="351" fontSize="18" fontWeight="500" textAnchor="middle" fill="#e3c48e">(10, 20)</text>
      <text x="421" y="403" fontSize="17" fontWeight="500" textAnchor="middle" fill="#f2ede3" data-width="120">{t("临键锁")}</text>
      <path d="M500 397H960" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <rect x="550" y="390" width="181" height="14" rx="7" fill="#e3c48e" stroke="none" opacity=".13"/>
      <path d="M550 397H731" stroke="#e3c48e" strokeWidth="1.3" fill="none"/>
      <circle cx="550" cy="397" r="5.5" fill="#191818" stroke="#e3c48e" strokeWidth="1.6"/>
      <circle cx="731" cy="397" r="10" fill="#e3c48e" opacity=".13"/>
      <circle cx="731" cy="397" r="6" fill="#e3c48e"/>
      <circle cx="912" cy="397" r="3.5" fill="#887d6d"/>
      <text x="1030" y="403" fontSize="18" fontWeight="500" textAnchor="middle" fill="#e3c48e">(10, 20]</text>
      <circle cx="498" cy="451" r="5" fill="#e3c48e"/>
      <text x="513" y="456" fontSize="15" fontWeight="400" textAnchor="start" fill="#bcb6ae" data-width="135">{t("包含记录")}</text>
      <circle cx="658" cy="451" r="5" fill="#222020" stroke="#e3c48e" strokeWidth="1.6"/>
      <text x="673" y="456" fontSize="15" fontWeight="400" textAnchor="start" fill="#bcb6ae" data-width="135">{t("不含端点")}</text>
      <path d="M814 451h35" stroke="#e3c48e" strokeWidth="1.3" fill="none"/>
      <text x="860" y="456" fontSize="15" fontWeight="400" textAnchor="start" fill="#bcb6ae" data-width="155">{t("锁定间隙")}</text>
    </g>
  );
}

function Replication({t}) {
  return (
    <g>
      {/* 半同步复制：确认写入中继日志，无需等待 SQL 回放 */}
      <rect x="363" y="238" width="230" height="198" rx="8" fill="url(#middleware-gradient)" stroke="#88755d"/>
      <rect x="873" y="238" width="230" height="198" rx="8" fill="url(#middleware-gradient)" stroke="#88755d"/>
      <text x="478" y="267" fontSize="18" fontWeight="600" textAnchor="middle" fill="#e3c48e" data-width="180">{t("主库")}</text>
      <text x="988" y="267" fontSize="18" fontWeight="600" textAnchor="middle" fill="#e3c48e" data-width="180">{t("副本")}</text>
      <rect x="383" y="288" width="190" height="34" rx="8" fill="#392f23" stroke="#e3c48e"/>
      <text x="478" y="310.5" fontSize="15" fontWeight="500" textAnchor="middle" fill="#e3c48e" data-width="174">{t("二进制日志  Binlog")}</text>
      <rect x="893" y="288" width="190" height="34" rx="8" fill="#392f23" stroke="#e3c48e"/>
      <text x="988" y="310.5" fontSize="15" fontWeight="500" textAnchor="middle" fill="#e3c48e" data-width="174">{t("中继日志  Relay Log")}</text>
      <path d="M594 305H870" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <text x="733" y="285" fontSize="15" fontWeight="400" textAnchor="middle" fill="#f2ede3" data-width="254">{t("①  发送带 GTID 的事务")}</text>
      <circle cx="732" cy="305" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="732" cy="305" r="3.2" fill="#e3c48e"/>
      <path d="M872 357H596" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)" strokeDasharray="5 4"/>
      <text x="733" y="345" fontSize="15" fontWeight="400" textAnchor="middle" fill="#e3c48e" data-width="251">{t("②  中继日志落盘后确认")}</text>
      <rect x="383" y="340" width="190" height="34" rx="8" fill="#222020" stroke="#70665b"/>
      <text x="478" y="362.5" fontSize="15" fontWeight="500" textAnchor="middle" fill="#f2ede3" data-width="172">{t("收到副本确认")}</text>
      <path d="M478 374v16" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <text x="478" y="413" fontSize="15" fontWeight="400" textAnchor="middle" fill="#f2ede3" data-width="200">{t("向客户端返回成功")}</text>
      <path d="M988 322v29" stroke="#aa9067" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)" strokeDasharray="5 4"/>
      <rect x="893" y="355" width="190" height="34" rx="8" fill="#222020" stroke="#70665b"/>
      <text x="988" y="377.5" fontSize="15" fontWeight="500" textAnchor="middle" fill="#f2ede3" data-width="172">{t("异步回放事务")}</text>
      <text x="988" y="416" fontSize="15" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="210">{t("更新已执行 GTID 集合")}</text>
      <text x="732" y="402" fontSize="15" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="252">{t("确认时无需等回放完成")}</text>
      <text x="733" y="464" fontSize="15" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="660">{t("GTID 按事务标识复制进度，切换后可跳过已执行的事务")}</text>
    </g>
  );
}

function Rehash({t}) {
  return (
    <g>
      {/* 渐进式扩容，每次迁移一个旧桶的整个冲突链 */}
      <text x="389" y="277" fontSize="17" fontWeight="600" textAnchor="middle" fill="#f2ede3" data-width="64">{t("旧表")}</text>
      <text x="389" y="297" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae">ht[0]</text>
      <text x="389" y="406" fontSize="17" fontWeight="600" textAnchor="middle" fill="#f2ede3" data-width="64">{t("新表")}</text>
      <text x="389" y="426" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae">ht[1]</text>
      <rect x="435" y="262" width="66" height="40" rx="8" fill="#242222" stroke="#70665b"/>
      <path d="M460 282h16" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <text x="468" y="254" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae">0</text>
      <rect x="515" y="262" width="66" height="40" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="548" y="288" fontSize="17" fontWeight="400" textAnchor="middle" fill="#e3c48e">A → B</text>
      <text x="548" y="254" fontSize="14" fontWeight="400" textAnchor="middle" fill="#e3c48e">1</text>
      <rect x="595" y="262" width="66" height="40" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="628" y="288" fontSize="17" fontWeight="400" textAnchor="middle" fill="#f2ede3">C</text>
      <text x="628" y="254" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae">2</text>
      <rect x="675" y="262" width="66" height="40" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="708" y="288" fontSize="17" fontWeight="400" textAnchor="middle" fill="#f2ede3">D</text>
      <text x="708" y="254" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae">3</text>
      <rect x="435" y="391" width="66" height="40" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="468" y="417" fontSize="17" fontWeight="400" textAnchor="middle" fill="#f2ede3">E</text>
      <text x="468" y="450" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae">0</text>
      <rect x="515" y="391" width="66" height="40" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="548" y="417" fontSize="17" fontWeight="400" textAnchor="middle" fill="#e3c48e">A</text>
      <text x="548" y="450" fontSize="14" fontWeight="400" textAnchor="middle" fill="#e3c48e">1</text>
      <rect x="595" y="391" width="66" height="40" rx="8" fill="#242222" stroke="#70665b"/>
      <path d="M620 411h16" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <text x="628" y="450" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae">2</text>
      <rect x="675" y="391" width="66" height="40" rx="8" fill="#242222" stroke="#70665b"/>
      <path d="M700 411h16" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <text x="708" y="450" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae">3</text>
      <rect x="755" y="391" width="66" height="40" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="788" y="417" fontSize="17" fontWeight="400" textAnchor="middle" fill="#f2ede3">F</text>
      <text x="788" y="450" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae">4</text>
      <rect x="835" y="391" width="66" height="40" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="868" y="417" fontSize="17" fontWeight="400" textAnchor="middle" fill="#e3c48e">B</text>
      <text x="868" y="450" fontSize="14" fontWeight="400" textAnchor="middle" fill="#e3c48e">5</text>
      <rect x="915" y="391" width="66" height="40" rx="8" fill="#242222" stroke="#70665b"/>
      <path d="M940 411h16" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <text x="948" y="450" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae">6</text>
      <rect x="995" y="391" width="66" height="40" rx="8" fill="#242222" stroke="#70665b"/>
      <path d="M1020 411h16" stroke="#70665b" strokeWidth="1.3" fill="none"/>
      <text x="1028" y="450" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae">7</text>
      <path d="M548 303V388" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M548 348H850Q868 348 868 366V388" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <circle cx="548" cy="348" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="548" cy="348" r="3.2" fill="#e3c48e"/>
      <text x="521" y="371" fontSize="15" fontWeight="600" textAnchor="middle" fill="#e3c48e">A</text>
      <text x="894" y="371" fontSize="15" fontWeight="600" textAnchor="middle" fill="#e3c48e">B</text>
      <text x="708" y="336" fontSize="15" fontWeight="400" textAnchor="middle" fill="#e3c48e" data-width="225">{t("按新表容量重新分桶")}</text>
      <path d="M784 246V303" stroke="#51483e" strokeWidth="1.3" fill="none"/>
      <text x="814" y="264" fontSize="18" fontWeight="600" textAnchor="start" fill="#e3c48e">rehashidx = 1</text>
      <text x="814" y="291" fontSize="15" fontWeight="400" textAnchor="start" fill="#bcb6ae" data-width="290">{t("桶 0 已迁完，正在迁移桶 1")}</text>
      <path d="M435 461H741M755 461H1061" stroke="#51483e" strokeWidth="1.3" fill="none"/>
    </g>
  );
}

function EventLoop({t}) {
  return (
    <g>
      {/* 启用多线程读写时，主线程等待各批次完成 */}
      <text x="421" y="248" fontSize="16" fontWeight="500" textAnchor="middle" fill="#bcb6ae" data-width="123">{t("事件分发")}</text>
      <text x="584" y="248" fontSize="16" fontWeight="500" textAnchor="middle" fill="#bcb6ae" data-width="123">{t("并行读取")}</text>
      <text x="761" y="248" fontSize="16" fontWeight="500" textAnchor="middle" fill="#e3c48e" data-width="123">{t("串行执行")}</text>
      <text x="938" y="248" fontSize="16" fontWeight="500" textAnchor="middle" fill="#bcb6ae" data-width="123">{t("并行写回")}</text>
      <rect x="354" y="314" width="134" height="60" rx="8" fill="url(#middleware-gradient)" stroke="#70665b"/>
      <text x="421" y="341" fontSize="17" fontWeight="600" textAnchor="middle" fill="#f2ede3">aeEventLoop</text>
      <text x="421" y="362" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="123">{t("套接字就绪")}</text>
      <rect x="691" y="314" width="140" height="60" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="761" y="341" fontSize="17" fontWeight="600" textAnchor="middle" fill="#e3c48e" data-width="96">{t("主线程")}</text>
      <text x="761" y="362" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="127">{t("执行 Redis 命令")}</text>
      <rect x="519" y="265" width="130" height="158" rx="10" fill="#211f1e" stroke="#51483e" strokeDasharray="4 4"/>
      <rect x="530" y="274" width="108" height="36" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="584" y="297" fontSize="15" fontWeight="400" textAnchor="middle" fill="#e3c48e" data-width="96">{t("主线程")}</text>
      <path d="M504 292h23" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M639 292h25" stroke="#e3c48e" strokeWidth="1.3" fill="none"/>
      <rect x="530" y="326" width="108" height="36" rx="8" fill="url(#middleware-gradient)" stroke="#70665b"/>
      <text x="584" y="349" fontSize="15" fontWeight="400" textAnchor="middle" fill="#f2ede3" data-width="97">{t("I/O 线程 1")}</text>
      <path d="M504 344h23" stroke="#aa916e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M639 344h25" stroke="#aa916e" strokeWidth="1.3" fill="none"/>
      <rect x="530" y="378" width="108" height="36" rx="8" fill="url(#middleware-gradient)" stroke="#70665b"/>
      <text x="584" y="401" fontSize="15" fontWeight="400" textAnchor="middle" fill="#f2ede3" data-width="97">{t("I/O 线程 2")}</text>
      <path d="M504 396h23" stroke="#aa916e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M639 396h25" stroke="#aa916e" strokeWidth="1.3" fill="none"/>
      <path d="M504 292v104M664 292v104" stroke="#aa916e" strokeWidth="1.3" fill="none"/>
      <circle cx="504" cy="344" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="504" cy="344" r="3.2" fill="#e3c48e"/>
      <circle cx="664" cy="344" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="664" cy="344" r="3.2" fill="#e3c48e"/>
      <rect x="873" y="265" width="130" height="158" rx="10" fill="#211f1e" stroke="#51483e" strokeDasharray="4 4"/>
      <rect x="884" y="274" width="108" height="36" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="938" y="297" fontSize="15" fontWeight="400" textAnchor="middle" fill="#e3c48e" data-width="96">{t("主线程")}</text>
      <path d="M858 292h23" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M993 292h25" stroke="#e3c48e" strokeWidth="1.3" fill="none"/>
      <rect x="884" y="326" width="108" height="36" rx="8" fill="url(#middleware-gradient)" stroke="#70665b"/>
      <text x="938" y="349" fontSize="15" fontWeight="400" textAnchor="middle" fill="#f2ede3" data-width="97">{t("I/O 线程 1")}</text>
      <path d="M858 344h23" stroke="#aa916e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M993 344h25" stroke="#aa916e" strokeWidth="1.3" fill="none"/>
      <rect x="884" y="378" width="108" height="36" rx="8" fill="url(#middleware-gradient)" stroke="#70665b"/>
      <text x="938" y="401" fontSize="15" fontWeight="400" textAnchor="middle" fill="#f2ede3" data-width="97">{t("I/O 线程 2")}</text>
      <path d="M858 396h23" stroke="#aa916e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M993 396h25" stroke="#aa916e" strokeWidth="1.3" fill="none"/>
      <path d="M858 292v104M1018 292v104" stroke="#aa916e" strokeWidth="1.3" fill="none"/>
      <circle cx="858" cy="344" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="858" cy="344" r="3.2" fill="#e3c48e"/>
      <circle cx="1018" cy="344" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="1018" cy="344" r="3.2" fill="#e3c48e"/>
      <path d="M488 344H504M831 344H858" stroke="#e3c48e" strokeWidth="1.3" fill="none"/>
      <path d="M664 344H688" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <path d="M1018 344H1042" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <rect x="1045" y="314" width="62" height="60" rx="8" fill="url(#middleware-gradient)" stroke="#70665b"/>
      <text x="1076" y="349" fontSize="15" fontWeight="400" textAnchor="middle" fill="#f2ede3" data-width="55">{t("客户端")}</text>
      <path d="M355 444H537M927 444H1108" stroke="#51483e" strokeWidth="1.3" fill="none"/>
      <text x="732" y="450" fontSize="16" fontWeight="400" textAnchor="middle" fill="#e3c48e" data-width="376">{t("读写完成后分别同步，主线程串行执行命令")}</text>
    </g>
  );
}

function Failover({t}) {
  return (
    <g>
      {/* Redis Cluster 的主节点失效与副本晋升 */}
      <text x="511" y="247" fontSize="17" fontWeight="500" textAnchor="middle" fill="#bcb6ae" data-width="230">{t("正常复制")}</text>
      <text x="951" y="247" fontSize="17" fontWeight="500" textAnchor="middle" fill="#e3c48e" data-width="217">{t("故障转移后")}</text>
      <rect x="439" y="266" width="144" height="40" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <circle cx="460" cy="286" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="460" cy="286" r="3.2" fill="#e3c48e"/>
      <text x="520" y="292" fontSize="16" fontWeight="500" textAnchor="middle" fill="#e3c48e" data-width="97">{t("主节点 A")}</text>
      <rect x="359" y="379" width="144" height="40" rx="8" fill="#242222" stroke="#70665b"/>
      <circle cx="380" cy="399" r="3" fill="#bcb6ae"/>
      <text x="440" y="405" fontSize="16" fontWeight="500" textAnchor="middle" fill="#f2ede3" data-width="97">{t("副本 B")}</text>
      <rect x="519" y="379" width="144" height="40" rx="8" fill="#242222" stroke="#70665b"/>
      <circle cx="540" cy="399" r="3" fill="#bcb6ae"/>
      <text x="600" y="405" fontSize="16" fontWeight="500" textAnchor="middle" fill="#f2ede3" data-width="97">{t("副本 C")}</text>
      <path d="M511 307V342H431V376" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)" strokeDasharray="5 4"/>
      <path d="M511 342H591V376" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)" strokeDasharray="5 4"/>
      <text x="511" y="368" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="142">{t("异步复制")}</text>
      <circle cx="511" cy="342" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="511" cy="342" r="3.2" fill="#e3c48e"/>
      <rect x="879" y="266" width="144" height="40" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <circle cx="900" cy="286" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="900" cy="286" r="3.2" fill="#e3c48e"/>
      <text x="960" y="292" fontSize="16" fontWeight="500" textAnchor="middle" fill="#e3c48e" data-width="102">{t("副本 B 晋升")}</text>
      <rect x="799" y="379" width="144" height="40" rx="8" fill="#242222" stroke="#70665b" strokeDasharray="5 4"/>
      <path d="M815 394l10 10m-10 0l10 -10" stroke="#bcb6ae" strokeWidth="1.3" fill="none"/>
      <text x="880" y="405" fontSize="16" fontWeight="500" textAnchor="middle" fill="#bcb6ae" data-width="102">{t("节点 A 离线")}</text>
      <rect x="959" y="379" width="144" height="40" rx="8" fill="#242222" stroke="#70665b"/>
      <circle cx="980" cy="399" r="3" fill="#bcb6ae"/>
      <text x="1040" y="405" fontSize="16" fontWeight="500" textAnchor="middle" fill="#f2ede3" data-width="97">{t("副本 C")}</text>
      <path d="M951 307V342H1031V376" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)" strokeDasharray="5 4"/>
      <circle cx="951" cy="342" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="951" cy="342" r="3.2" fill="#e3c48e"/>
      <text x="956" y="368" fontSize="14" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="145">{t("异步复制")}</text>
      <path d="M667 265V372M797 265V372" stroke="#51483e" strokeWidth="1.3" fill="none"/>
      <rect x="675" y="268" width="114" height="39" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="732" y="293" fontSize="16" fontWeight="400" textAnchor="middle" fill="#f2ede3" data-width="103">{t("A 故障")}</text>
      <path d="M732 308V327" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <text x="732" y="349" fontSize="15" fontWeight="400" textAnchor="middle" fill="#e3c48e" data-width="119">{t("多数主节点")}</text>
      <text x="732" y="371" fontSize="15" fontWeight="400" textAnchor="middle" fill="#e3c48e" data-width="119">{t("投票授权")}</text>
      <path d="M732 380V394" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <text x="732" y="416" fontSize="16" fontWeight="400" textAnchor="middle" fill="#f2ede3" data-width="120">{t("B 当选")}</text>
      <path d="M380 448H522M942 448H1084" stroke="#51483e" strokeWidth="1.3" fill="none"/>
      <text x="732" y="454" fontSize="16" fontWeight="400" textAnchor="middle" fill="#bcb6ae" data-width="411">{t("集群通过 Gossip 传播节点状态和故障信息")}</text>
    </g>
  );
}

function BloomFilter({t}) {
  return (
    <g>
      {/* 布隆过滤器：查询只要有一位为零就能排除 */}
      <text x="403" y="249" fontSize="17" fontWeight="600" textAnchor="middle" fill="#e3c48e" data-width="84">{t("写入 A")}</text>
      <text x="403" y="449" fontSize="17" fontWeight="600" textAnchor="middle" fill="#f2ede3" data-width="84">{t("查询 B")}</text>
      <rect x="479" y="227" width="86" height="34" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="522" y="249" fontSize="15" fontWeight="500" textAnchor="middle" fill="#e3c48e">h1 → 2</text>
      <path d="M522 262V307" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <rect x="659" y="227" width="86" height="34" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="702" y="249" fontSize="15" fontWeight="500" textAnchor="middle" fill="#e3c48e">h2 → 5</text>
      <path d="M702 262V307" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <rect x="899" y="227" width="86" height="34" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="942" y="249" fontSize="15" fontWeight="500" textAnchor="middle" fill="#e3c48e">h3 → 9</text>
      <path d="M942 262V307" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)"/>
      <rect x="479" y="427" width="86" height="34" rx="8" fill="url(#middleware-gradient)" stroke="#70665b"/>
      <text x="522" y="449" fontSize="15" fontWeight="500" textAnchor="middle" fill="#bcb6ae">h1 → 2</text>
      <path d="M522 426V367" stroke="#aa916e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)" strokeDasharray="5 4"/>
      <rect x="779" y="427" width="86" height="34" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="822" y="449" fontSize="15" fontWeight="500" textAnchor="middle" fill="#e3c48e">h2 → 7</text>
      <path d="M822 426V367" stroke="#e3c48e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)" strokeDasharray="5 4"/>
      <rect x="899" y="427" width="86" height="34" rx="8" fill="url(#middleware-gradient)" stroke="#70665b"/>
      <text x="942" y="449" fontSize="15" fontWeight="500" textAnchor="middle" fill="#bcb6ae">h3 → 9</text>
      <path d="M942 426V367" stroke="#aa916e" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)" strokeDasharray="5 4"/>
      <rect x="376" y="310" width="52" height="54" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="402" y="344" fontSize="23" fontWeight="400" textAnchor="middle" fill="#bcb6ae">0</text>
      <text x="386" y="300" fontSize="13" fontWeight="400" textAnchor="middle" fill="#bcb6ae">0</text>
      <rect x="436" y="310" width="52" height="54" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="462" y="344" fontSize="23" fontWeight="400" textAnchor="middle" fill="#bcb6ae">0</text>
      <text x="446" y="300" fontSize="13" fontWeight="400" textAnchor="middle" fill="#bcb6ae">1</text>
      <rect x="496" y="310" width="52" height="54" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="522" y="344" fontSize="23" fontWeight="600" textAnchor="middle" fill="#e3c48e">1</text>
      <text x="506" y="300" fontSize="13" fontWeight="400" textAnchor="middle" fill="#bcb6ae">2</text>
      <rect x="556" y="310" width="52" height="54" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="582" y="344" fontSize="23" fontWeight="400" textAnchor="middle" fill="#bcb6ae">0</text>
      <text x="566" y="300" fontSize="13" fontWeight="400" textAnchor="middle" fill="#bcb6ae">3</text>
      <rect x="616" y="310" width="52" height="54" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="642" y="344" fontSize="23" fontWeight="400" textAnchor="middle" fill="#bcb6ae">0</text>
      <text x="626" y="300" fontSize="13" fontWeight="400" textAnchor="middle" fill="#bcb6ae">4</text>
      <rect x="676" y="310" width="52" height="54" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="702" y="344" fontSize="23" fontWeight="600" textAnchor="middle" fill="#e3c48e">1</text>
      <text x="686" y="300" fontSize="13" fontWeight="400" textAnchor="middle" fill="#bcb6ae">5</text>
      <rect x="736" y="310" width="52" height="54" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="762" y="344" fontSize="23" fontWeight="400" textAnchor="middle" fill="#bcb6ae">0</text>
      <text x="746" y="300" fontSize="13" fontWeight="400" textAnchor="middle" fill="#bcb6ae">6</text>
      <rect x="796" y="310" width="52" height="54" rx="8" fill="#302c29" stroke="#f2ede3"/>
      <text x="822" y="344" fontSize="23" fontWeight="600" textAnchor="middle" fill="#f2ede3">0</text>
      <text x="806" y="300" fontSize="13" fontWeight="400" textAnchor="middle" fill="#bcb6ae">7</text>
      <rect x="856" y="310" width="52" height="54" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="882" y="344" fontSize="23" fontWeight="400" textAnchor="middle" fill="#bcb6ae">0</text>
      <text x="866" y="300" fontSize="13" fontWeight="400" textAnchor="middle" fill="#bcb6ae">8</text>
      <rect x="916" y="310" width="52" height="54" rx="8" fill="#382e23" stroke="#e3c48e"/>
      <text x="942" y="344" fontSize="23" fontWeight="600" textAnchor="middle" fill="#e3c48e">1</text>
      <text x="926" y="300" fontSize="13" fontWeight="400" textAnchor="middle" fill="#bcb6ae">9</text>
      <rect x="976" y="310" width="52" height="54" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="1002" y="344" fontSize="23" fontWeight="400" textAnchor="middle" fill="#bcb6ae">0</text>
      <text x="986" y="300" fontSize="13" fontWeight="400" textAnchor="middle" fill="#bcb6ae">10</text>
      <rect x="1036" y="310" width="52" height="54" rx="8" fill="#242222" stroke="#70665b"/>
      <text x="1062" y="344" fontSize="23" fontWeight="400" textAnchor="middle" fill="#bcb6ae">0</text>
      <text x="1046" y="300" fontSize="13" fontWeight="400" textAnchor="middle" fill="#bcb6ae">11</text>
      <text x="1010" y="250" fontSize="15" fontWeight="400" textAnchor="start" fill="#e3c48e" data-width="100">{t("置为 1")}</text>
      <text x="1010" y="449" fontSize="15" fontWeight="400" textAnchor="start" fill="#e3c48e" data-width="103">{t("一定不存在")}</text>
      <text x="632" y="398" fontSize="16" fontWeight="400" textAnchor="middle" fill="#e3c48e" data-width="140">{t("位 7 为 0")}</text>
      <path d="M687 392H807" stroke="#aa916e" strokeWidth="1.3" fill="none"/>
      <circle cx="822" cy="392" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="822" cy="392" r="3.2" fill="#e3c48e"/>
    </g>
  );
}

function Label({x, y, width, children, muted = false}) {
  return (
    <text x={x} y={y} data-width={width} textAnchor="middle" fontSize="17"
      fill={muted ? '#bcb6ae' : '#e3c48e'}>{children}</text>
  );
}

function Block({x, y, width, children}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="56" rx="8"
        fill="url(#middleware-gradient)" stroke="#957d59"/>
      <Label x={x + width / 2} y={y + 34} width={width - 16}>{children}</Label>
    </g>
  );
}

function Arrow({d, dashed}) {
  return <path d={d} stroke="#c9a672" strokeWidth="1.5" fill="none"
    markerEnd="url(#middleware-arrow)" strokeDasharray={dashed ? '5 5' : undefined}/>;
}

function Storage({t}) {
  return (
    <g>
      <Label x={435} y={268} width={146}>{t("顺序写")}</Label>
      <Arrow d="M367 315H506"/>
      {[0, 1, 2, 3, 4].map(i => (
        <g key={i} transform={`translate(${516 + 80 * i} 0)`}>
          <rect y="282" width="72" height="66" rx="8" fill="url(#middleware-gradient)"
            stroke={i === 2 ? '#e3c48e' : '#70665b'}/>
          <use href="#middleware-letter" x="36" y="315"/>
          <Label x={36} y={269} width={72} muted={i !== 2}>{i * 128}</Label>
        </g>
      ))}
      <Label x={712} y={238} width={300}>{t("偏移量")}</Label>
      <Arrow d="M911 315H1094"/>
      <Label x={1002} y={268} width={180}>{t("零拷贝")}</Label>
      <Label x={1002} y={349} width={184} muted>sendfile</Label>
      <Block x={379} y={395} width={184}>{t("消息索引")}</Block>
      <Arrow d="M565 423H617"/>
      <Block x={620} y={395} width={184}>#02 → 256</Block>
      <Arrow d="M712 393V351" dashed/>
    </g>
  );
}

function Transaction({t}) {
  return (
    <g>
      <Block x={361} y={245} width={174}>{t("生产者")}</Block>
      <Arrow d="M537 273H607"/>
      <Block x={610} y={245} width={188}>{t("半消息")}</Block>
      <Arrow d="M704 303V334H448V378" dashed/>
      <Block x={361} y={381} width={174}>{t("本地事务")}</Block>
      <Arrow d="M537 409H571V383H633"/>
      <Arrow d="M571 409V453H633" dashed/>
      <Block x={636} y={355} width={136}>{t("提交")}</Block>
      <Block x={636} y={425} width={136}>{t("回滚")}</Block>
      <Arrow d="M774 383H1008V304"/>
      <Label x={883} y={370} width={190}>{t("投递")}</Label>
      <Block x={920} y={245} width={176}>{t("消费者")}</Block>
      <Arrow d="M774 453H920" dashed/>
      <Label x={1008} y={459} width={168} muted>{t("丢弃")}</Label>
    </g>
  );
}

function Protocol({t}) {
  return (
    <g>
      <Block x={361} y={256} width={166}>{t("生产者")}</Block>
      <Arrow d="M529 284H607"/>
      <rect x="610" y="246" width="244" height="76" rx="8" stroke="#957d59" fill="url(#middleware-gradient)"/>
      {[642,702,762,822].map(x => <use key={x} href="#middleware-letter" x={x} y="284"/>)}
      <Arrow d="M856 284H935" dashed/>
      <Block x={938} y={256} width={166}>{t("消费者")}</Block>
      <Label x={1021} y={343} width={190} muted>{t("异步处理")}</Label>
      <path d="M682 324L372 389M722 324L1092 389" stroke="#88755d" strokeDasharray="4 5"/>
      <Block x={372} y={393} width={176}>{t("消息长度")}</Block>
      <Block x={552} y={393} width={176}>{t("消息类型")}</Block>
      <Block x={732} y={393} width={360}>{t("消息体")}</Block>
    </g>
  );
}

function Queue({t}) {
  return (
    <g>
      <Label x={432} y={265} width={164}>{t("生产者")}</Label>
      <Label x={1020} y={265} width={164}>{t("消费者")}</Label>
      <Label x={732} y={251} width={320}>{t("滑动窗口")}</Label>
      <Label x={607} y={425} width={224} muted>{t("重试耗尽")}</Label>
      <rect x="569" y="271" width="326" height="112" rx="8" fill="url(#middleware-gradient)" stroke="#8e7c60"/>
      <rect x="644" y="292" width="176" height="70" rx="8" fill="#e3c48e12" stroke="#e3c48e" strokeDasharray="5 4"/>
      <use href="#middleware-letter" x="608" y="327"/>
      <use href="#middleware-letter" x="670" y="327"/>
      <use href="#middleware-letter" x="732" y="327"/>
      <use href="#middleware-letter" x="794" y="327"/>
      <use href="#middleware-letter" x="856" y="327"/>
      <use href="#middleware-letter" x="432" y="312"/>
      <use href="#middleware-letter" x="447" y="327"/>
      <use href="#middleware-letter" x="462" y="342"/>
      <use href="#middleware-letter" x="1020" y="327"/>
      <path d="M488 327H565M896 327H992" stroke="#c9a672" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)" strokeDasharray="5,5"/>
      <circle cx="944" cy="327" r="5" fill="#e3c48e" filter="url(#middleware-glow)" opacity=".55"/>
      <circle cx="944" cy="327" r="3.2" fill="#e3c48e"/>
      <path d="M732 383v36h133" stroke="#8e7d62" strokeWidth="1.3" fill="none" markerEnd="url(#middleware-arrow)" strokeDasharray="5,5"/>
      <text x="876" y="425" fontSize="15" fontWeight="400" textAnchor="start" fill="#bcb6ae" data-width="228">{t("死信队列（DLQ）")}</text>
    </g>
  );
}

export const diagrams = [[InnoDB, PageSplit, Locks, Replication], [Rehash, EventLoop, Failover, BloomFilter], [Storage, Transaction, Queue, Protocol]];

export function DiagramBackground() {
  return (
    <>
      <defs>
      <linearGradient id="middleware-gradient" x2="0" y2="1"><stop stopColor="#302b25"/><stop offset="1" stopColor="#1d1a19"/></linearGradient>
      <radialGradient id="middleware-light"><stop stopColor="#403228" stopOpacity=".5"/><stop offset="1" stopColor="#181719" stopOpacity="0"/></radialGradient>
      <pattern id="middleware-grid" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".85" fill="#c7ab81" opacity=".19"/></pattern>
      <filter id="middleware-glow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="4"/></filter>
      <marker id="middleware-arrow" markerUnits="userSpaceOnUse" markerWidth="7" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L7 4L0 8Z" fill="#9d8e77"/></marker>
      <g id="middleware-letter" stroke="#d9bc8a" strokeWidth="1.4" fill="#322b23"><rect x="-20" y="-15" width="40" height="30" rx="6"/><path d="M-18 -11L0 3L18 -11" fill="none"/></g>
      </defs>
      <rect width="812" height="286" x="326" y="207" fill="url(#middleware-light)"/>
      <rect width="812" height="286" x="326" y="207" fill="url(#middleware-grid)"/>
      <path d="M344 239v-13h13M1107 226h13v13M344 465v13h13M1107 478h13v-13" stroke="#544b40" strokeWidth="1.3" fill="none"/>
    </>
  );
}
