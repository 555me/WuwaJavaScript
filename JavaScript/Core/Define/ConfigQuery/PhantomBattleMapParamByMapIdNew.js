"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhantomBattleMapParamByMapIdNew = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhantomBattleMapParam_1 = require("../Config/PhantomBattleMapParam"),
    DB = "db_phantombattle.db",
    FILE = "s.声骸大作战外围.xlsx",
    TABLE = "PhantomBattleMapParam",
    COMMAND = "select BinData from `PhantomBattleMapParam` where MapId=?",
    KEY_PREFIX = "PhantomBattleMapParamByMapIdNew",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomBattleMapParamByMapIdNew.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomBattleMapParamByMapIdNew.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configPhantomBattleMapParamByMapIdNew.GetConfigList(";
exports.configPhantomBattleMapParamByMapIdNew = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var a = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${t})`),
            n = (a?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (o) {
                var i = KEY_PREFIX + `#${t})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (m) return a?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair)) {
                const m = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["MapId", t])) break;
                    var e = void 0;
                    if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["MapId", t]), !
                        n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    e = PhantomBattleMapParam_1.PhantomBattleMapParam.getRootAsPhantomBattleMapParam(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    m.push(e)
                }
                return o && (i = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, m, m.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        a?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhantomBattleMapParamByMapIdNew.js.map
