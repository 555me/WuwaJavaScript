"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSkillGameplayButtonByGameplayType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SkillGameplayButton_1 = require("../Config/SkillGameplayButton"),
    DB = "db_skillbutton.db",
    FILE = "j.技能按钮.xlsx",
    TABLE = "SkillGameplayButton",
    COMMAND = "select BinData from `SkillGameplayButton` where GameplayType=?",
    KEY_PREFIX = "SkillGameplayButtonByGameplayType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSkillGameplayButtonByGameplayType.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSkillGameplayButtonByGameplayType.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configSkillGameplayButtonByGameplayType.GetConfigList(";
exports.configSkillGameplayButtonByGameplayType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (t) {
                var e = KEY_PREFIX + `#${o})`;
                const l = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (l) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), l
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const l = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["GameplayType", o]))
                        break;
                    var a = void 0;
                    if ([i, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["GameplayType",
                            o
                        ]), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = SkillGameplayButton_1.SkillGameplayButton.getRootAsSkillGameplayButton(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(a.buffer)));
                    l.push(a)
                }
                return t && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, l, l.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SkillGameplayButtonByGameplayType.js.map
