"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configNewPlayerSupportActivityV2ById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    NewPlayerSupportActivityV2_1 = require("../Config/NewPlayerSupportActivityV2"),
    DB = "db_newplayersupportactivityv2.db",
    FILE = "x.新玩家助力活动V2.xlsx",
    TABLE = "NewPlayerSupportActivityV2",
    COMMAND = "select BinData from `NewPlayerSupportActivityV2` where Id=?",
    KEY_PREFIX = "NewPlayerSupportActivityV2ById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configNewPlayerSupportActivityV2ById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configNewPlayerSupportActivityV2ById.GetConfig"),
    CONFIG_STAT_PREFIX = "configNewPlayerSupportActivityV2ById.GetConfig(";
exports.configNewPlayerSupportActivityV2ById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (t, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`),
            e = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (o) {
                var n = KEY_PREFIX + `#${t})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (r) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t])) {
                n = void 0;
                if ([e, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), e) {
                    const r = NewPlayerSupportActivityV2_1.NewPlayerSupportActivityV2
                        .getRootAsNewPlayerSupportActivityV2(new byte_buffer_1.ByteBuffer(new Uint8Array(n
                            .buffer)));
                    return o && (e = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=NewPlayerSupportActivityV2ById.js.map
