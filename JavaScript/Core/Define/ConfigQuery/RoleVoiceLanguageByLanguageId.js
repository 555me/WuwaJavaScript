"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRoleVoiceLanguageByLanguageId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RoleVoiceLanguage_1 = require("../Config/RoleVoiceLanguage"),
    DB = "db_menu.db",
    FILE = "s.设置系统.xlsx",
    TABLE = "RoleVoiceLanguage",
    COMMAND = "select BinData from `RoleVoiceLanguage` where LanguageId=?",
    KEY_PREFIX = "RoleVoiceLanguageByLanguageId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRoleVoiceLanguageByLanguageId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRoleVoiceLanguageByLanguageId.GetConfig"),
    CONFIG_STAT_PREFIX = "configRoleVoiceLanguageByLanguageId.GetConfig(";
exports.configRoleVoiceLanguageByLanguageId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            g = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (g) {
            if (n) {
                var a = KEY_PREFIX + `#${o})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (i) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), i
            }
            if (g = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["LanguageId", o])) {
                a = void 0;
                if ([g, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["LanguageId", o]),
                    g) {
                    const i = RoleVoiceLanguage_1.RoleVoiceLanguage.getRootAsRoleVoiceLanguage(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(a.buffer)));
                    return n && (g = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(g, i)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RoleVoiceLanguageByLanguageId.js.map
