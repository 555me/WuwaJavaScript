"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDrinksRoleLikeDrinkById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DrinksRoleLikeDrink_1 = require("../Config/DrinksRoleLikeDrink"),
    DB = "db_drinks.db",
    FILE = "t.调饮料.xlsx",
    TABLE = "DrinksRoleLikeDrink",
    COMMAND = "select BinData from `DrinksRoleLikeDrink` where Id=?",
    KEY_PREFIX = "DrinksRoleLikeDrinkById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDrinksRoleLikeDrinkById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDrinksRoleLikeDrinkById.GetConfig"),
    CONFIG_STAT_PREFIX = "configDrinksRoleLikeDrinkById.GetConfig(";
exports.configDrinksRoleLikeDrinkById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            e = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (i) {
                var t = KEY_PREFIX + `#${n})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (r) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), e) {
                    const r = DrinksRoleLikeDrink_1.DrinksRoleLikeDrink.getRootAsDrinksRoleLikeDrink(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return i && (e = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DrinksRoleLikeDrinkById.js.map
