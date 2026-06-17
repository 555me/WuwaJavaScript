"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoEffectById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoEffect_1 = require("../Config/KurotatoEffect"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_效果.xlsx",
    TABLE = "KurotatoEffect",
    COMMAND = "select BinData from `KurotatoEffect` where Id=?",
    KEY_PREFIX = "KurotatoEffectById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoEffectById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoEffectById.GetConfig"),
    CONFIG_STAT_PREFIX = "configKurotatoEffectById.GetConfig(";
exports.configKurotatoEffectById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            f = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (f) {
            if (t) {
                var e = KEY_PREFIX + `#${o})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (i) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), i
            }
            if (f = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                e = void 0;
                if ([f, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), f) {
                    const i = KurotatoEffect_1.KurotatoEffect.getRootAsKurotatoEffect(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return t && (f = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(f, i)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoEffectById.js.map
