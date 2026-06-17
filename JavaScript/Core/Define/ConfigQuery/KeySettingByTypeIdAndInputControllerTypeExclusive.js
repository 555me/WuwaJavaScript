"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKeySettingByTypeIdAndInputControllerTypeExclusive = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KeySetting_1 = require("../Config/KeySetting"),
    DB = "db_menu.db",
    FILE = "s.设置系统.xlsx",
    TABLE = "KeySetting",
    COMMAND = "select BinData from `KeySetting` where TypeId=? AND InputControllerType=? AND ExclusiveType = ?",
    KEY_PREFIX = "KeySettingByTypeIdAndInputControllerTypeExclusive",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKeySettingByTypeIdAndInputControllerTypeExclusive.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph(
        "configKeySettingByTypeIdAndInputControllerTypeExclusive.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configKeySettingByTypeIdAndInputControllerTypeExclusive.GetConfigList(";
exports.configKeySettingByTypeIdAndInputControllerTypeExclusive = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (n, o, e, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${n}#${o}#${e})`),
            C = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (C) {
            if (t) {
                var g = KEY_PREFIX + `#${n}#${o}#${e})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(g);
                if (f) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (C = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, o, ...logPair) && ConfigCommon_1.ConfigCommon.BindInt(
                    handleId, 3, e, ...logPair)) {
                const f = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["TypeId", n], [
                            "InputControllerType", o
                        ], ["ExclusiveType", e])) break;
                    var r = void 0;
                    if ([C, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TypeId", n], [
                            "InputControllerType", o
                        ], ["ExclusiveType", e]), !C) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...
                            logPair), i?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon
                        .AllConfigStatementStat.Stop();
                    r = KeySetting_1.KeySetting.getRootAsKeySetting(new byte_buffer_1.ByteBuffer(new Uint8Array(
                        r.buffer)));
                    f.push(r)
                }
                return t && (g = KEY_PREFIX + `#${n}#${o}#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(g, f, f
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KeySettingByTypeIdAndInputControllerTypeExclusive.js.map
