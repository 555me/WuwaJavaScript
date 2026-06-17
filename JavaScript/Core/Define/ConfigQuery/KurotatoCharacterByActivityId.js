"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoCharacterByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoCharacter_1 = require("../Config/KurotatoCharacter"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_角色.xlsx",
    TABLE = "KurotatoCharacter",
    COMMAND = "select BinData from `KurotatoCharacter` where ActivityId=?",
    KEY_PREFIX = "KurotatoCharacterByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoCharacterByActivityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoCharacterByActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configKurotatoCharacterByActivityId.GetConfigList(";
exports.configKurotatoCharacterByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${t})`),
            n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (o) {
                var a = KEY_PREFIX + `#${t})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (e) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair)) {
                const e = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", t]))
                        break;
                    var r = void 0;
                    if ([n, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            t]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    r = KurotatoCharacter_1.KurotatoCharacter.getRootAsKurotatoCharacter(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(r.buffer)));
                    e.push(r)
                }
                return o && (a = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, e, e.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoCharacterByActivityId.js.map
