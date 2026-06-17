"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configEmotionBubbleMonsterConfigByBp = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    EmotionBubbleMonsterConfig_1 = require("../Config/EmotionBubbleMonsterConfig"),
    DB = "db_emotionbubblemonsterconfig.db",
    FILE = "k.可视化编辑/c.Csv/g.怪物表情气泡映射/*.csv*",
    TABLE = "EmotionBubbleMonsterConfig",
    COMMAND = "select BinData from `EmotionBubbleMonsterConfig` where MonsterBp=?",
    KEY_PREFIX = "EmotionBubbleMonsterConfigByBp",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configEmotionBubbleMonsterConfigByBp.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configEmotionBubbleMonsterConfigByBp.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configEmotionBubbleMonsterConfigByBp.GetConfigList(";
exports.configEmotionBubbleMonsterConfigByBp = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (n) {
                var e = KEY_PREFIX + `#${o})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (f) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (i = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, o, ...logPair)) {
                const f = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["MonsterBp", o]))
                        break;
                    var C = void 0;
                    if ([i, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["MonsterBp",
                        o]), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    C = EmotionBubbleMonsterConfig_1.EmotionBubbleMonsterConfig
                        .getRootAsEmotionBubbleMonsterConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(C
                            .buffer)));
                    f.push(C)
                }
                return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, f, f.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=EmotionBubbleMonsterConfigByBp.js.map
