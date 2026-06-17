"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPinballSkillDisplayConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PinballSkillDisplayConfig_1 = require("../Config/PinballSkillDisplayConfig"),
    DB = "db_pinballbattle.db",
    FILE = "x.星弹奇游_角色.xlsx",
    TABLE = "PinballSkillDisplayConfig",
    COMMAND = "select BinData from `PinballSkillDisplayConfig` where Id=?",
    KEY_PREFIX = "PinballSkillDisplayConfigById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPinballSkillDisplayConfigById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPinballSkillDisplayConfigById.GetConfig"),
    CONFIG_STAT_PREFIX = "configPinballSkillDisplayConfigById.GetConfig(";
exports.configPinballSkillDisplayConfigById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (i, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`),
            l = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (l) {
            if (n) {
                var t = KEY_PREFIX + `#${i})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (a) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (l = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", i])) {
                t = void 0;
                if ([l, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", i]), l) {
                    const a = PinballSkillDisplayConfig_1.PinballSkillDisplayConfig
                        .getRootAsPinballSkillDisplayConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(t
                            .buffer)));
                    return n && (l = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(l, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PinballSkillDisplayConfigById.js.map
