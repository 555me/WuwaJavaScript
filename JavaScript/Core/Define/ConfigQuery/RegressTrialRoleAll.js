"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRegressTrialRoleAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RegressTrialRole_1 = require("../Config/RegressTrialRole"),
    DB = "db_regressactivity.db",
    FILE = "h.回流活动(新).xlsx",
    TABLE = "RegressTrialRole",
    COMMAND = "select BinData from `RegressTrialRole`",
    KEY_PREFIX = "RegressTrialRoleAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRegressTrialRoleAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRegressTrialRoleAll.GetConfigList");
exports.configRegressTrialRoleAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var e;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), e =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var i = KEY_PREFIX + ")";
                const n = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (n) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), n
            }
            const n = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !e)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                t = RegressTrialRole_1.RegressTrialRole.getRootAsRegressTrialRole(new byte_buffer_1.ByteBuffer(
                    new Uint8Array(t.buffer)));
                n.push(t)
            }
            return o && (i = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(i, n, n.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), n
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RegressTrialRoleAll.js.map
