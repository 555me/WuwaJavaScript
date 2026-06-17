"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configNewbieMainActTaskAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    NewbieMainActTask_1 = require("../Config/NewbieMainActTask"),
    DB = "db_newplayersupportactivityv2.db",
    FILE = "x.新手主线奖励新.xlsx",
    TABLE = "NewbieMainActTask",
    COMMAND = "select BinData from `NewbieMainActTask`",
    KEY_PREFIX = "NewbieMainActTaskAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configNewbieMainActTaskAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configNewbieMainActTaskAll.GetConfigList");
exports.configNewbieMainActTaskAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i = !0) => {
        var o;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), o =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (i) {
                var t = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), e
            }
            const e = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var n = void 0;
                if ([o, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !o)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                n = NewbieMainActTask_1.NewbieMainActTask.getRootAsNewbieMainActTask(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(n.buffer)));
                e.push(n)
            }
            return i && (t = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(t, e, e.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=NewbieMainActTaskAll.js.map
