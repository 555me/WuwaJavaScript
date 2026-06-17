"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRoleDevProjectAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RoleDevProject_1 = require("../Config/RoleDevProject"),
    DB = "db_roledev.db",
    FILE = "g.共鸣者培养计划.xlsx",
    TABLE = "RoleDevProject",
    COMMAND = "select BinData from `RoleDevProject`",
    KEY_PREFIX = "RoleDevProjectAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRoleDevProjectAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRoleDevProjectAll.GetConfigList");
exports.configRoleDevProjectAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var e;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), e =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var t = KEY_PREFIX + ")";
                const i = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (i) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), i
            }
            const i = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var n = void 0;
                if ([e, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !e)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                n = RoleDevProject_1.RoleDevProject.getRootAsRoleDevProject(new byte_buffer_1.ByteBuffer(
                    new Uint8Array(n.buffer)));
                i.push(n)
            }
            return o && (t = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(t, i, i.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RoleDevProjectAll.js.map
