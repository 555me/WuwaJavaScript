"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configWuWuLogisticsDescByGroupId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    WuWuLogisticsDesc_1 = require("../Config/WuWuLogisticsDesc"),
    DB = "db_wuwutask.db",
    FILE = "w.呜呜签到.xlsx",
    TABLE = "WuWuLogisticsDesc",
    COMMAND = "select BinData from `WuWuLogisticsDesc` where GroupId=?",
    KEY_PREFIX = "WuWuLogisticsDescByGroupId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWuWuLogisticsDescByGroupId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configWuWuLogisticsDescByGroupId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configWuWuLogisticsDescByGroupId.GetConfigList(";
exports.configWuWuLogisticsDescByGroupId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (i) {
                var e = KEY_PREFIX + `#${o})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const g = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["GroupId", o])) break;
                    var s = void 0;
                    if ([n, s] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["GroupId", o]),
                        !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    s = WuWuLogisticsDesc_1.WuWuLogisticsDesc.getRootAsWuWuLogisticsDesc(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(s.buffer)));
                    g.push(s)
                }
                return i && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, g, g.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WuWuLogisticsDescByGroupId.js.map
