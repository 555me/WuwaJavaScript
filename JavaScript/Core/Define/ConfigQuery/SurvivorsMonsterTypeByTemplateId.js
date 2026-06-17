"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSurvivorsMonsterTypeByTemplateId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SurvivorsMonsterType_1 = require("../Config/SurvivorsMonsterType"),
    DB = "db_survivors.db",
    FILE = "x.幸存者_怪物.xlsx",
    TABLE = "SurvivorsMonsterType",
    COMMAND = "select BinData from `SurvivorsMonsterType` where TemplateId=?",
    KEY_PREFIX = "SurvivorsMonsterTypeByTemplateId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSurvivorsMonsterTypeByTemplateId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSurvivorsMonsterTypeByTemplateId.GetConfig"),
    CONFIG_STAT_PREFIX = "configSurvivorsMonsterTypeByTemplateId.GetConfig(";
exports.configSurvivorsMonsterTypeByTemplateId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (e) {
                var i = KEY_PREFIX + `#${o})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (r) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["TemplateId", o])) {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TemplateId", o]),
                    t) {
                    const r = SurvivorsMonsterType_1.SurvivorsMonsterType.getRootAsSurvivorsMonsterType(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return e && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SurvivorsMonsterTypeByTemplateId.js.map
