"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDrinksRequireListByRoleId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DrinksRequireList_1 = require("../Config/DrinksRequireList"),
    DB = "db_drinks.db",
    FILE = "t.调饮料.xlsx",
    TABLE = "DrinksRequireList",
    COMMAND = "select BinData from `DrinksRequireList` where RoleId=?",
    KEY_PREFIX = "DrinksRequireListByRoleId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDrinksRequireListByRoleId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configDrinksRequireListByRoleId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configDrinksRequireListByRoleId.GetConfigList(";
exports.configDrinksRequireListByRoleId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (o) {
                var e = KEY_PREFIX + `#${i})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (C) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["RoleId", i])) break;
                    var r = void 0;
                    if ([t, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleId", i]), !
                        t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    r = DrinksRequireList_1.DrinksRequireList.getRootAsDrinksRequireList(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(r.buffer)));
                    C.push(r)
                }
                return o && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, C, C.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DrinksRequireListByRoleId.js.map
