"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoLevelByDifficulty = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoLevel_1 = require("../Config/KurotatoLevel"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_关卡.xlsx",
    TABLE = "KurotatoLevel",
    COMMAND = "select BinData from `KurotatoLevel` where Difficulty=?",
    KEY_PREFIX = "KurotatoLevelByDifficulty",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoLevelByDifficulty.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoLevelByDifficulty.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configKurotatoLevelByDifficulty.GetConfigList(";
exports.configKurotatoLevelByDifficulty = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (t) {
                var e = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (a) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["Difficulty", o]))
                        break;
                    var f = void 0;
                    if ([n, f] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Difficulty",
                            o]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    f = KurotatoLevel_1.KurotatoLevel.getRootAsKurotatoLevel(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(f.buffer)));
                    a.push(f)
                }
                return t && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, a, a.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoLevelByDifficulty.js.map
