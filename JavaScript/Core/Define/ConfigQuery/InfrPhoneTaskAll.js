"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configInfrPhoneTaskAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    InfrPhoneTask_1 = require("../Config/InfrPhoneTask"),
    DB = "db_infrastructure.db",
    FILE = "j.基建_档案馆.xlsx",
    TABLE = "InfrPhoneTask",
    COMMAND = "select BinData from `InfrPhoneTask`",
    KEY_PREFIX = "InfrPhoneTaskAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configInfrPhoneTaskAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configInfrPhoneTaskAll.GetConfigList");
exports.configInfrPhoneTaskAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (n = !0) => {
        var o;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), o =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (n) {
                var t = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), e
            }
            const e = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var i = void 0;
                if ([o, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !o)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                i = InfrPhoneTask_1.InfrPhoneTask.getRootAsInfrPhoneTask(new byte_buffer_1.ByteBuffer(
                    new Uint8Array(i.buffer)));
                e.push(i)
            }
            return n && (t = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(t, e, e.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=InfrPhoneTaskAll.js.map
