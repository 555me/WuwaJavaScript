"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDollGrabItemComboCsvAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DollGrabItemComboCsv_1 = require("../Config/DollGrabItemComboCsv"),
    DB = "db_dollgrabitemcombocsv.db",
    FILE = "k.可视化编辑/c.Csv/j.夹娃娃机物品组合/*.csv*",
    TABLE = "DollGrabItemComboCsv",
    COMMAND = "select BinData from `DollGrabItemComboCsv`",
    KEY_PREFIX = "DollGrabItemComboCsvAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDollGrabItemComboCsvAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configDollGrabItemComboCsvAll.GetConfigList");
exports.configDollGrabItemComboCsvAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var t;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), t =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var n = KEY_PREFIX + ")";
                const C = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (C) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), C
            }
            const C = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !t)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                i = DollGrabItemComboCsv_1.DollGrabItemComboCsv.getRootAsDollGrabItemComboCsv(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(i.buffer)));
                C.push(i)
            }
            return o && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, C, C.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DollGrabItemComboCsvAll.js.map
