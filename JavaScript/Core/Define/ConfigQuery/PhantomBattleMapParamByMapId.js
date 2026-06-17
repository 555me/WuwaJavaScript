"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhantomBattleMapParamByMapId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhantomBattleMapParam_1 = require("../Config/PhantomBattleMapParam"),
    DB = "db_phantombattle.db",
    FILE = "s.声骸大作战外围.xlsx",
    TABLE = "PhantomBattleMapParam",
    COMMAND = "select BinData from `PhantomBattleMapParam` where MapId=?",
    KEY_PREFIX = "PhantomBattleMapParamByMapId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomBattleMapParamByMapId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomBattleMapParamByMapId.GetConfig"),
    CONFIG_STAT_PREFIX = "configPhantomBattleMapParamByMapId.GetConfig(";
exports.configPhantomBattleMapParamByMapId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (a, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${a})`),
            n = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (t) {
                var e = KEY_PREFIX + `#${a})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (i) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), i
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, a, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["MapId", a])) {
                e = void 0;
                if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["MapId", a]), n) {
                    const i = PhantomBattleMapParam_1.PhantomBattleMapParam.getRootAsPhantomBattleMapParam(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return t && (n = KEY_PREFIX + `#${a})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, i)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhantomBattleMapParamByMapId.js.map
