"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhotoFightActivityByInstId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhotoFightActivity_1 = require("../Config/PhotoFightActivity"),
    DB = "db_fightphotograph.db",
    FILE = "p.拍照战斗活动.xlsx",
    TABLE = "PhotoFightActivity",
    COMMAND = "select BinData from `PhotoFightActivity` where InstId=?",
    KEY_PREFIX = "PhotoFightActivityByInstId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhotoFightActivityByInstId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPhotoFightActivityByInstId.GetConfig"),
    CONFIG_STAT_PREFIX = "configPhotoFightActivityByInstId.GetConfig(";
exports.configPhotoFightActivityByInstId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (t, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`),
            n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (o) {
                var g = KEY_PREFIX + `#${t})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(g);
                if (e) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["InstId", t])) {
                g = void 0;
                if ([n, g] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["InstId", t]), n) {
                    const e = PhotoFightActivity_1.PhotoFightActivity.getRootAsPhotoFightActivity(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(g.buffer)));
                    return o && (n = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhotoFightActivityByInstId.js.map
