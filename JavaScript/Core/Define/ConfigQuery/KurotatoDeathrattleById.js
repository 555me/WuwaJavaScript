"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoDeathrattleById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoDeathrattle_1 = require("../Config/KurotatoDeathrattle"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_怪物.xlsx",
    TABLE = "KurotatoDeathrattle",
    COMMAND = "select BinData from `KurotatoDeathrattle` where Id=?",
    KEY_PREFIX = "KurotatoDeathrattleById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoDeathrattleById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoDeathrattleById.GetConfig"),
    CONFIG_STAT_PREFIX = "configKurotatoDeathrattleById.GetConfig(";
exports.configKurotatoDeathrattleById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (t, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (o) {
                var a = KEY_PREFIX + `#${t})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (i) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), i
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t])) {
                a = void 0;
                if ([e, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), e) {
                    const i = KurotatoDeathrattle_1.KurotatoDeathrattle.getRootAsKurotatoDeathrattle(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    return o && (e = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, i)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoDeathrattleById.js.map
