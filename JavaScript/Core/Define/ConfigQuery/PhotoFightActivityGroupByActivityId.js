"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhotoFightActivityGroupByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhotoFightActivityGroup_1 = require("../Config/PhotoFightActivityGroup"),
    DB = "db_fightphotograph.db",
    FILE = "p.拍照战斗活动.xlsx",
    TABLE = "PhotoFightActivityGroup",
    COMMAND = "select BinData from `PhotoFightActivityGroup` where ActivityId=?",
    KEY_PREFIX = "PhotoFightActivityGroupByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhotoFightActivityGroupByActivityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPhotoFightActivityGroupByActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configPhotoFightActivityGroupByActivityId.GetConfigList(";
exports.configPhotoFightActivityGroupByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${t})`),
            n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (o) {
                var g = KEY_PREFIX + `#${t})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(g);
                if (r) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair)) {
                const r = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", t]))
                        break;
                    var e = void 0;
                    if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            t]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    e = PhotoFightActivityGroup_1.PhotoFightActivityGroup.getRootAsPhotoFightActivityGroup(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    r.push(e)
                }
                return o && (g = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(g, r, r.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhotoFightActivityGroupByActivityId.js.map
