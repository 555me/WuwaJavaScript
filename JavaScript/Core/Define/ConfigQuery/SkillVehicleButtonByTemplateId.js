"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSkillVehicleButtonByTemplateId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SkillVehicleButton_1 = require("../Config/SkillVehicleButton"),
    DB = "db_skillbutton.db",
    FILE = "j.技能按钮.xlsx",
    TABLE = "SkillVehicleButton",
    COMMAND = "select BinData from `SkillVehicleButton` where TemplateId=?",
    KEY_PREFIX = "SkillVehicleButtonByTemplateId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSkillVehicleButtonByTemplateId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSkillVehicleButtonByTemplateId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configSkillVehicleButtonByTemplateId.GetConfigList(";
exports.configSkillVehicleButtonByTemplateId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${t})`),
            e = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (o) {
                var n = KEY_PREFIX + `#${t})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (C) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["TemplateId", t]))
                        break;
                    var l = void 0;
                    if ([e, l] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TemplateId",
                            t]), !e) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    l = SkillVehicleButton_1.SkillVehicleButton.getRootAsSkillVehicleButton(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(l.buffer)));
                    C.push(l)
                }
                return o && (n = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, C, C.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SkillVehicleButtonByTemplateId.js.map
