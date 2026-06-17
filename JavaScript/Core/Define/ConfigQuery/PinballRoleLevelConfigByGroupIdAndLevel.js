"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPinballRoleLevelConfigByGroupIdAndLevel = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PinballRoleLevelConfig_1 = require("../Config/PinballRoleLevelConfig"),
    DB = "db_pinballbattle.db",
    FILE = "x.星弹奇游_角色.xlsx",
    TABLE = "PinballRoleLevelConfig",
    COMMAND = "select BinData from `PinballRoleLevelConfig` where GroupId=? AND Level=?",
    KEY_PREFIX = "PinballRoleLevelConfigByGroupIdAndLevel",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPinballRoleLevelConfigByGroupIdAndLevel.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPinballRoleLevelConfigByGroupIdAndLevel.GetConfig"),
    CONFIG_STAT_PREFIX = "configPinballRoleLevelConfigByGroupIdAndLevel.GetConfig(";
exports.configPinballRoleLevelConfigByGroupIdAndLevel = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${n})`),
            l = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (l) {
            if (e) {
                var t = KEY_PREFIX + `#${o}#${n})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (C) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (l = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["GroupId", o], ["Level", n])) {
                t = void 0;
                if ([l, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["GroupId", o], [
                        "Level", n
                    ]), l) {
                    const C = PinballRoleLevelConfig_1.PinballRoleLevelConfig.getRootAsPinballRoleLevelConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return e && (l = KEY_PREFIX + `#${o}#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(l, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PinballRoleLevelConfigByGroupIdAndLevel.js.map
