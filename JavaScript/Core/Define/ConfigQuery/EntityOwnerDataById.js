"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configEntityOwnerDataById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    EntityOwnerData_1 = require("../Config/EntityOwnerData"),
    DB = "db_entityownerdata.db",
    FILE = "UniverseEditor/EntityOwnerConfig/EntityOwner.csv",
    TABLE = "EntityOwnerData",
    COMMAND = "select BinData from `EntityOwnerData` where Guid=?",
    KEY_PREFIX = "EntityOwnerDataById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configEntityOwnerDataById.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configEntityOwnerDataById.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configEntityOwnerDataById.GetConfigList(";
exports.configEntityOwnerDataById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${t})`),
            o = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o) {
            if (n) {
                var e = KEY_PREFIX + `#${t})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (o = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, t, ...logPair)) {
                const r = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["Guid", t])) break;
                    var a = void 0;
                    if ([o, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Guid", t]), !o)
                        return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                            getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                            .Stop();
                    a = EntityOwnerData_1.EntityOwnerData.getRootAsEntityOwnerData(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(a.buffer)));
                    r.push(a)
                }
                return n && (e = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r, r.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=EntityOwnerDataById.js.map
