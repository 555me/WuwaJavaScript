"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configNewPlayerSupV2TrialByTrialRoleGroupId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    NewPlayerSupV2Trial_1 = require("../Config/NewPlayerSupV2Trial"),
    DB = "db_newplayersupportactivityv2.db",
    FILE = "x.新玩家助力活动V2.xlsx",
    TABLE = "NewPlayerSupV2Trial",
    COMMAND = "select BinData from `NewPlayerSupV2Trial` where TrialRoleGroupId=?",
    KEY_PREFIX = "NewPlayerSupV2TrialByTrialRoleGroupId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configNewPlayerSupV2TrialByTrialRoleGroupId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configNewPlayerSupV2TrialByTrialRoleGroupId.GetConfig"),
    CONFIG_STAT_PREFIX = "configNewPlayerSupV2TrialByTrialRoleGroupId.GetConfig(",
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configNewPlayerSupV2TrialByTrialRoleGroupId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configNewPlayerSupV2TrialByTrialRoleGroupId.GetConfigList(";
exports.configNewPlayerSupV2TrialByTrialRoleGroupId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (i) {
                var r = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (t) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["TrialRoleGroupId", o])) {
                r = void 0;
                if ([e, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TrialRoleGroupId",
                        o
                    ]), e) {
                    const t = NewPlayerSupV2Trial_1.NewPlayerSupV2Trial.getRootAsNewPlayerSupV2Trial(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(r.buffer)));
                    return i && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    },
    GetConfigList: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (i) {
                var r = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (a) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["TrialRoleGroupId",
                            o])) break;
                    var t = void 0;
                    if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "TrialRoleGroupId", o
                        ]), !e) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    t = NewPlayerSupV2Trial_1.NewPlayerSupV2Trial.getRootAsNewPlayerSupV2Trial(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(t.buffer)));
                    a.push(t)
                }
                return i && (r = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, a, a.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=NewPlayerSupV2TrialByTrialRoleGroupId.js.map
