"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDollGrabItemComboCsvById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DollGrabItemComboCsv_1 = require("../Config/DollGrabItemComboCsv"),
    DB = "db_dollgrabitemcombocsv.db",
    FILE = "k.可视化编辑/c.Csv/j.夹娃娃机物品组合/*.csv*",
    TABLE = "DollGrabItemComboCsv",
    COMMAND = "select BinData from `DollGrabItemComboCsv` where Id=?",
    KEY_PREFIX = "DollGrabItemComboCsvById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDollGrabItemComboCsvById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDollGrabItemComboCsvById.GetConfig"),
    CONFIG_STAT_PREFIX = "configDollGrabItemComboCsvById.GetConfig(";
exports.configDollGrabItemComboCsvById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            C = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (C) {
            if (n) {
                var e = KEY_PREFIX + `#${o})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (i) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), i
            }
            if (C = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                e = void 0;
                if ([C, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), C) {
                    const i = DollGrabItemComboCsv_1.DollGrabItemComboCsv.getRootAsDollGrabItemComboCsv(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return n && (C = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(C, i)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DollGrabItemComboCsvById.js.map
