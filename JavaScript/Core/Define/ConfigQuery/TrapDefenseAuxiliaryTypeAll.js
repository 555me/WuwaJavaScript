"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTrapDefenseAuxiliaryTypeAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TrapDefenseAuxiliaryType_1 = require("../Config/TrapDefenseAuxiliaryType"),
    DB = "db_trapdefense.db",
    FILE = "x.陷阱塔防活动_机关.xlsx",
    TABLE = "TrapDefenseAuxiliaryType",
    COMMAND = "select BinData from `TrapDefenseAuxiliaryType`",
    KEY_PREFIX = "TrapDefenseAuxiliaryTypeAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTrapDefenseAuxiliaryTypeAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configTrapDefenseAuxiliaryTypeAll.GetConfigList");
exports.configTrapDefenseAuxiliaryTypeAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (e = !0) => {
        var i;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), i =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (e) {
                var n = KEY_PREFIX + ")";
                const t = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (t) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), t
            }
            const t = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var o = void 0;
                if ([i, o] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !i)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                o = TrapDefenseAuxiliaryType_1.TrapDefenseAuxiliaryType.getRootAsTrapDefenseAuxiliaryType(
                    new byte_buffer_1.ByteBuffer(new Uint8Array(o.buffer)));
                t.push(o)
            }
            return e && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, t, t.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TrapDefenseAuxiliaryTypeAll.js.map
