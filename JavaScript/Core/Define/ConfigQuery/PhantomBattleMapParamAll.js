"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhantomBattleMapParamAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhantomBattleMapParam_1 = require("../Config/PhantomBattleMapParam"),
    DB = "db_phantombattle.db",
    FILE = "s.声骸大作战外围.xlsx",
    TABLE = "PhantomBattleMapParam",
    COMMAND = "select BinData from `PhantomBattleMapParam`",
    KEY_PREFIX = "PhantomBattleMapParamAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomBattleMapParamAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomBattleMapParamAll.GetConfigList");
exports.configPhantomBattleMapParamAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t = !0) => {
        var o;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), o =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (t) {
                var a = KEY_PREFIX + ")";
                const i = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (i) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), i
            }
            const i = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var n = void 0;
                if ([o, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !o)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                n = PhantomBattleMapParam_1.PhantomBattleMapParam.getRootAsPhantomBattleMapParam(
                    new byte_buffer_1.ByteBuffer(new Uint8Array(n.buffer)));
                i.push(n)
            }
            return t && (a = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(a, i, i.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhantomBattleMapParamAll.js.map
