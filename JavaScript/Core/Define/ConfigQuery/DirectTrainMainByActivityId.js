"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDirectTrainMainByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DirectTrainMain_1 = require("../Config/DirectTrainMain"),
    DB = "db_directtrain.db",
    FILE = "j.剧情直通车活动.xlsx",
    TABLE = "DirectTrainMain",
    COMMAND = "select BinData from `DirectTrainMain` where ActivityId=?",
    KEY_PREFIX = "DirectTrainMainByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDirectTrainMainByActivityId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDirectTrainMainByActivityId.GetConfig"),
    CONFIG_STAT_PREFIX = "configDirectTrainMainByActivityId.GetConfig(";
exports.configDirectTrainMainByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (i, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`),
            o = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o) {
            if (n) {
                var e = KEY_PREFIX + `#${i})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (a) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ActivityId", i])) {
                e = void 0;
                if ([o, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", i]),
                    o) {
                    const a = DirectTrainMain_1.DirectTrainMain.getRootAsDirectTrainMain(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return n && (o = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(o, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DirectTrainMainByActivityId.js.map
