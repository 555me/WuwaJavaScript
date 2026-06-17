"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configEmotionBubbleAnimalConfigByBp = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    EmotionBubbleAnimalConfig_1 = require("../Config/EmotionBubbleAnimalConfig"),
    DB = "db_emotionbubbleanimalconfig.db",
    FILE = "k.可视化编辑/c.Csv/d.动物表情气泡映射/*.csv*",
    TABLE = "EmotionBubbleAnimalConfig",
    COMMAND = "select BinData from `EmotionBubbleAnimalConfig` where MonsterBp=?",
    KEY_PREFIX = "EmotionBubbleAnimalConfigByBp",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configEmotionBubbleAnimalConfigByBp.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configEmotionBubbleAnimalConfigByBp.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configEmotionBubbleAnimalConfigByBp.GetConfigList(";
exports.configEmotionBubbleAnimalConfigByBp = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (n) {
                var e = KEY_PREFIX + `#${o})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (m) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (t = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, o, ...logPair)) {
                const m = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["MonsterBp", o]))
                        break;
                    var C = void 0;
                    if ([t, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["MonsterBp",
                        o]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    C = EmotionBubbleAnimalConfig_1.EmotionBubbleAnimalConfig
                        .getRootAsEmotionBubbleAnimalConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(C
                            .buffer)));
                    m.push(C)
                }
                return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, m, m.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=EmotionBubbleAnimalConfigByBp.js.map
