"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configActivityPermanentFilterAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ActivityPermanentFilter_1 = require("../Config/ActivityPermanentFilter"),
    DB = "db_activity.db",
    FILE = "h.活动.xlsx",
    TABLE = "ActivityPermanentFilter",
    COMMAND = "select BinData from `ActivityPermanentFilter`",
    KEY_PREFIX = "ActivityPermanentFilterAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configActivityPermanentFilterAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configActivityPermanentFilterAll.GetConfigList");
exports.configActivityPermanentFilterAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t = !0) => {
        var i;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), i =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (t) {
                var n = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), e
            }
            const e = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var o = void 0;
                if ([i, o] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !i)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                o = ActivityPermanentFilter_1.ActivityPermanentFilter.getRootAsActivityPermanentFilter(
                    new byte_buffer_1.ByteBuffer(new Uint8Array(o.buffer)));
                e.push(o)
            }
            return t && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, e, e.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ActivityPermanentFilterAll.js.map
