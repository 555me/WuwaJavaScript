"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDrinksDrinkMixById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DrinksDrinkMix_1 = require("../Config/DrinksDrinkMix"),
    DB = "db_drinks.db",
    FILE = "t.调饮料.xlsx",
    TABLE = "DrinksDrinkMix",
    COMMAND = "select BinData from `DrinksDrinkMix` where Id=?",
    KEY_PREFIX = "DrinksDrinkMixById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDrinksDrinkMixById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDrinksDrinkMixById.GetConfig"),
    CONFIG_STAT_PREFIX = "configDrinksDrinkMixById.GetConfig(";
exports.configDrinksDrinkMixById = {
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
                var r = KEY_PREFIX + `#${n})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (e) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                r = void 0;
                if ([t, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), t) {
                    const e = DrinksDrinkMix_1.DrinksDrinkMix.getRootAsDrinksDrinkMix(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(r.buffer)));
                    return i && (t = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DrinksDrinkMixById.js.map
