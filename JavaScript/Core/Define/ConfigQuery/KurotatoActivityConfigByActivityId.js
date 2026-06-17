"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoActivityConfigByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoActivityConfig_1 = require("../Config/KurotatoActivityConfig"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_活动.xlsx",
    TABLE = "KurotatoActivityConfig",
    COMMAND = "select BinData from `KurotatoActivityConfig` where ActivityId=?",
    KEY_PREFIX = "KurotatoActivityConfigByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoActivityConfigByActivityId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoActivityConfigByActivityId.GetConfig"),
    CONFIG_STAT_PREFIX = "configKurotatoActivityConfigByActivityId.GetConfig(";
exports.configKurotatoActivityConfigByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (t, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`),
            n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (o) {
                var C = KEY_PREFIX + `#${t})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (f) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ActivityId", t])) {
                C = void 0;
                if ([n, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", t]),
                    n) {
                    const f = KurotatoActivityConfig_1.KurotatoActivityConfig.getRootAsKurotatoActivityConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(C.buffer)));
                    return o && (n = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoActivityConfigByActivityId.js.map
