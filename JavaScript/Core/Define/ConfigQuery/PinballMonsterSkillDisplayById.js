"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPinballMonsterSkillDisplayById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PinballMonsterSkillDisplay_1 = require("../Config/PinballMonsterSkillDisplay"),
    DB = "db_pinballbattle.db",
    FILE = "x.星弹奇游_怪物.xlsx",
    TABLE = "PinballMonsterSkillDisplay",
    COMMAND = "select BinData from `PinballMonsterSkillDisplay` where Id=?",
    KEY_PREFIX = "PinballMonsterSkillDisplayById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPinballMonsterSkillDisplayById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPinballMonsterSkillDisplayById.GetConfig"),
    CONFIG_STAT_PREFIX = "configPinballMonsterSkillDisplayById.GetConfig(";
exports.configPinballMonsterSkillDisplayById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            l = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (l) {
            if (i) {
                var t = KEY_PREFIX + `#${n})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (e) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (l = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                t = void 0;
                if ([l, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), l) {
                    const e = PinballMonsterSkillDisplay_1.PinballMonsterSkillDisplay
                        .getRootAsPinballMonsterSkillDisplay(new byte_buffer_1.ByteBuffer(new Uint8Array(t
                            .buffer)));
                    return i && (l = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(l, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PinballMonsterSkillDisplayById.js.map
