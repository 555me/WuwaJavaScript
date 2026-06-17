"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDrinksDrinkBaseById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DrinksDrinkBase_1 = require("../Config/DrinksDrinkBase"),
    DB = "db_drinks.db",
    FILE = "t.调饮料.xlsx",
    TABLE = "DrinksDrinkBase",
    COMMAND = "select BinData from `DrinksDrinkBase` where Id=?",
    KEY_PREFIX = "DrinksDrinkBaseById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDrinksDrinkBaseById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDrinksDrinkBaseById.GetConfig"),
    CONFIG_STAT_PREFIX = "configDrinksDrinkBaseById.GetConfig(";
exports.configDrinksDrinkBaseById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            t = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (i) {
                var e = KEY_PREFIX + `#${n})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                e = void 0;
                if ([t, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), t) {
                    const r = DrinksDrinkBase_1.DrinksDrinkBase.getRootAsDrinksDrinkBase(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return i && (t = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DrinksDrinkBaseById.js.map
