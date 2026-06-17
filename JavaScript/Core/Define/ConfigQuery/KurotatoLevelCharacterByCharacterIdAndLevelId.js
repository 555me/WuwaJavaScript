"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoLevelCharacterByCharacterIdAndLevelId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoLevelCharacter_1 = require("../Config/KurotatoLevelCharacter"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_角色.xlsx",
    TABLE = "KurotatoLevelCharacter",
    COMMAND = "select BinData from `KurotatoLevelCharacter` where CharacterId=? And LevelId=?",
    KEY_PREFIX = "KurotatoLevelCharacterByCharacterIdAndLevelId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoLevelCharacterByCharacterIdAndLevelId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph(
        "configKurotatoLevelCharacterByCharacterIdAndLevelId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configKurotatoLevelCharacterByCharacterIdAndLevelId.GetConfigList(";
exports.configKurotatoLevelCharacterByCharacterIdAndLevelId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, t, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var a = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${t})`),
            n = (a?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (e) {
                var r = KEY_PREFIX + `#${o}#${t})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (C) return a?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, t, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["CharacterId", o], [
                            "LevelId", t
                        ])) break;
                    var i = void 0;
                    if ([n, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["CharacterId",
                            o], ["LevelId", t]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...
                            logPair), a?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon
                        .AllConfigStatementStat.Stop();
                    i = KurotatoLevelCharacter_1.KurotatoLevelCharacter.getRootAsKurotatoLevelCharacter(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    C.push(i)
                }
                return e && (r = KEY_PREFIX + `#${o}#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, C, C
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        a?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoLevelCharacterByCharacterIdAndLevelId.js.map
